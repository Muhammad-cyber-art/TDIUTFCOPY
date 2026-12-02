from urllib.parse import urlencode, urlsplit

from django.conf import settings
from django.core.paginator import InvalidPage, Paginator
from django.db import DatabaseError, connection
from django.http import Http404, HttpResponse, JsonResponse
from django.shortcuts import get_object_or_404, redirect, render
from django.utils.html import strip_tags
from django.views.decorators.http import require_safe

from content import models as m
from .routes import DETAIL, LANGUAGES, SECTIONS


def language(request):
    value = request.GET.get("lang", "uz")
    return value if value in LANGUAGES else "uz"


def localized(row, base, lang):
    return getattr(row, f"{base}_{lang}", "") or getattr(row, f"{base}_uz", "") or ""


def safe_link(value):
    if not value or any(ord(c) < 32 for c in value) or "\\" in value:
        return ""
    try:
        parts = urlsplit(value)
    except ValueError:
        return ""
    if parts.scheme in ("http", "https") and parts.hostname:
        return value
    return value if value.startswith("/") and not value.startswith(("//", "/admin", "/health")) else ""


def card(row, lang, detail=False):
    title = next((s for base in ("title", "otdel_name", "full_name", "name") if (s := localized(row, base, lang))), "")
    title = title or getattr(row, "title", "")
    text = next((s for base in ("desc", "descriptions", "malumot", "kafedra_malumotlari") if (s := localized(row, base, lang))), "")
    destination = {m.News: "news", m.Article: "qqk", m.Department: "department"}.get(type(row))
    if destination and not detail:
        link = f"/{destination}/{row.pk}"
        text = strip_tags(text)[:220]
    else:
        link = safe_link(getattr(row, "link", "") or getattr(row, "url_link", ""))
    photo = "" if isinstance(row, m.SectionContent) else getattr(row, "image", "")
    if isinstance(row, m.SectionContent):
        photo = f"/backend/editor/images/{row.image_id}/" if row.image_id else ""
    return {"key": f"{row._meta.model_name}-{row.pk}", "title": title, "text": text,
            "link": link, "image": safe_link(photo) if isinstance(photo, str) else "",
            "meta": " · ".join(str(v) for v in (getattr(row, "code", ""), getattr(row, "price", ""),
                    localized(row, "lavozim", lang), localized(row, "uchrashuv_vaqti", lang),
                    getattr(row, "cantact", ""), getattr(row, "email", ""), getattr(row, "created_at", "")) if v)}


def listing(request, rows, lang):
    pages = Paginator(rows, 12)
    try:
        page = pages.page(request.GET.get("page", "1"))
    except InvalidPage as err:
        raise Http404 from err
    return [card(row, lang) for row in page], {"current": page.number, "total": pages.num_pages, "count": pages.count}


@require_safe
def frontend(request, section="", pk=None):
    lang = language(request)
    idx = LANGUAGES.index(lang)
    detail_row = None
    if pk is not None:
        section, model = DETAIL[section]
        detail_row = get_object_or_404(model, pk=pk, published=True)
    spec = SECTIONS[section]
    if spec.alias:
        return redirect("/" + spec.alias + "?" + urlencode({"lang": lang}))
    name = spec.labels[idx]
    overview = []
    blocks = m.SectionContent.objects.filter(section=section or "home", published=True)
    if pk is not None:
        overview = [card(detail_row, lang, detail=True)]
        name = overview[0]["title"] or name
        rows = m.DepartmentMember.objects.filter(category=detail_row, published=True) if section == "department" else m.SectionContent.objects.none()
    elif section == "":
        overview = [card(row, lang) for row in blocks[:12]]
        rows = m.News.objects.filter(published=True)[:6]
    elif spec.model:
        overview = [card(row, lang) for row in blocks[:12]]
        rows = spec.model.objects.filter(published=True)
        if spec.category:
            rows = rows.filter(channel=spec.category)
    else:
        rows = blocks
    sort = request.GET.get("sort", "editorial")
    if sort not in {"editorial", "name"}:
        raise Http404
    fields = {field.name for field in rows.model._meta.fields}
    sort_key = next((key for key in (f"title_{lang}", f"name_{lang}", f"full_name_{lang}", "title") if key in fields), None)
    sortable = bool(sort_key and section)
    if sort == "name" and sortable:
        rows = rows.order_by(sort_key, "pk")
    items, pager = listing(request, rows, lang)
    navigation = [{"path": "/" + key, "label": item.labels[idx]} for key, item in SECTIONS.items() if not item.alias]
    data = {"section": section, "detail": pk is not None, "lang": lang, "name": name, "intro": overview,
            "sortable": sortable, "sort": sort, "items": items, "pager": pager, "navigation": navigation}
    params = {"lang": lang}
    if pager["current"] > 1:
        params["page"] = pager["current"]
    canonical = request.build_absolute_uri(request.path.rstrip("/") or "/").split("?")[0] + "?" + urlencode(params)
    description = next((strip_tags(obj["text"])[:160] for obj in overview if obj["text"]), name + " · Ochiq Kampus")
    return render(request, "portal/index.html", {"data": data, "canonical": canonical,
                  "description": description, "title": name, "lang": lang})


@require_safe
def health(request):
    try:
        with connection.cursor() as cur:
            cur.execute("SELECT 1")
    except DatabaseError:
        return JsonResponse({"status": "unavailable"}, status=503)
    return JsonResponse({"status": "ok"})


@require_safe
def robots(request):
    sitemap = request.build_absolute_uri("/sitemap.xml")
    return HttpResponse(f"User-agent: *\nDisallow: /admin/\nDisallow: /backend/\nSitemap: {sitemap}\n", content_type="text/plain")


def error_response(request, status):
    if request.path.startswith("/backend/"):
        return JsonResponse({"error": "Resource unavailable", "status": status}, status=status)
    return render(request, "portal/error.html", {"status": status}, status=status)


@require_safe
def search_page(request):
    from content.views import find_matches
    query = request.GET.get("q", "").strip()
    if len(query) > 100:
        return JsonResponse({"error": "Query too long"}, status=400)
    lang = language(request)
    idx = LANGUAGES.index(lang)
    navigation = [{"path": "/" + key, "label": spec.labels[idx]} for key, spec in SECTIONS.items() if not spec.alias]
    matches = []
    if len(query) >= 2:
        matches = [{"title": item["label"], "link": item["path"], "key": item["path"]} for item in navigation
                   if query.casefold() in item["label"].casefold()]
        matches.extend({"title": row["title"], "link": row["url"], "key": f"{row['kind']}-{row['id']}"}
                       for row in find_matches(query, lang))
    name = ("Qidiruv", "Поиск", "Search")[idx]
    data = {"name": name, "search": True, "query": query, "items": matches, "intro": [], "section": "search",
            "navigation": navigation, "lang": lang, "pager": {"current": 1, "total": 1, "count": len(matches)}}
    response = render(request, "portal/index.html", {"data": data, "lang": lang, "title": name,
                      "description": name, "canonical": request.build_absolute_uri()})
    response["X-Robots-Tag"] = "noindex"
    return response
