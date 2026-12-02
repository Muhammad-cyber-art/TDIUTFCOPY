import json
import re
from io import BytesIO
from urllib.parse import urlsplit

from portal.routes import LANGUAGES, SECTIONS, DETAIL
from django.contrib.admin.views.decorators import staff_member_required
from django.db import transaction
from django.http import HttpResponse, JsonResponse
from django.shortcuts import get_object_or_404, redirect
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_POST
from PIL import Image, ImageOps, UnidentifiedImageError

from .models import ElementRevision, PageElement, SiteImage, SectionContent


def can_edit(request):
    return request.user.is_active and request.user.is_staff and request.user.has_perm("content.change_pageelement")


@staff_member_required
def editor_entry(request):
    if not can_edit(request):
        return HttpResponse(status=403)
    return redirect("/?editor=1")


@require_GET
@ensure_csrf_cookie
def configuration(request):
    scope = request.GET.get("path", "/")
    lang = request.GET.get("lang", "uz")
    if len(scope) > 240 or lang not in LANGUAGES:
        return JsonResponse({"error": "Invalid scope"}, status=400)
    detail = re.fullmatch(r"/(news|department|qqk)/(\d+)/?", scope)
    if detail and not DETAIL[detail[1]][1].objects.filter(pk=detail[2], published=True).exists():
        return JsonResponse({"error": "Unknown page"}, status=404)
    rows = PageElement.objects.filter(scope__in=("global", scope), language=lang, slot__startswith="portal/").values("scope", "slot", "language", "settings", "revision")
    editable = can_edit(request)
    pages = ["/" + k for k,v in SECTIONS.items() if not v.alias] if editable else []
    return JsonResponse({"elements": list(rows), "editable": editable, "pages": pages})


def string(value, limit):
    if not isinstance(value, str) or len(value) > limit:
        raise ValueError
    return value


def url(value, image=False):
    string(value, 2048)
    if value != value.strip() or any(ord(c) < 32 for c in value) or "\\" in value or value.startswith("//"):
        raise ValueError
    parts = urlsplit(value)
    if parts.scheme in ("http", "https") and parts.hostname:
        return value
    if not image and parts.scheme in ("mailto", "tel"):
        return value
    if value.startswith(("/admin", "/health", "/backend/")) and not re.fullmatch(r"/backend/editor/images/[0-9]+/", value):
        raise ValueError
    if value.startswith("/") or (not image and value.startswith("#")):
        return value
    raise ValueError


def validate(settings):
    allowed = {"texts", "icons", "htmlText", "src", "alt", "href", "background", "hidden", "additions", "order", "title", "placeholder"}
    if not isinstance(settings, dict) or settings.keys() - allowed:
        raise ValueError
    for key, value in settings.items():
        if key == "texts":
            if not isinstance(value, dict) or len(value) > 150:
                raise ValueError
            for index, text in value.items():
                if not re.fullmatch(r"[0-9]{1,3}", index):
                    raise ValueError
                string(text, 30000)
        elif key == "icons":
            if not isinstance(value, dict) or len(value) > 100:
                raise ValueError
            for index, source in value.items():
                if not re.fullmatch(r"[0-9]{1,3}", index):
                    raise ValueError
                url(source, image=True)
        elif key in {"href", "src", "background"}:
            url(value, image=key != "href")
        elif key == "hidden":
            if not isinstance(value, bool):
                raise ValueError
        elif key == "order":
            if not isinstance(value, list) or len(value) > 500:
                raise ValueError
            for slot in value:
                string(slot, 480)
        elif key == "additions":
            if not isinstance(value, list) or len(value) > 100:
                raise ValueError
            for block in value:
                if not isinstance(block, dict) or block.keys() - {"type", "text", "url"}:
                    raise ValueError
                if block.get("type") not in ("heading", "text", "link", "image"):
                    raise ValueError
                string(block.get("text"), 12000)
                if block["type"] in ("link", "image"):
                    url(block.get("url"), image=block["type"] == "image")
        else:
            string(value, 60000 if key == "htmlText" else 1000)


@require_POST
def save_element(request):
    if not can_edit(request):
        return JsonResponse({"error": "Tahrirlash huquqi kerak."}, status=403)
    try:
        if len(request.body) > 300000:
            raise ValueError
        data = json.loads(request.body)
        scope, lang, slot = data["scope"], data["language"], data["slot"]
        if not re.fullmatch(r"(?:global|/[\w/-]{0,239})", scope) or lang not in ("uz", "ru", "en"):
            raise ValueError
        if not string(slot, 480).startswith("portal/") or type(data["revision"]) is not int or data["revision"] < 0:
            raise ValueError
        validate(data["settings"])
    except (ValueError, TypeError, KeyError):
        return JsonResponse({"error": "Qiymat yoki havola noto‘g‘ri."}, status=400)

    with transaction.atomic():
        locked = PageElement.objects.select_for_update()
        lookup = {"scope": scope, "language": lang, "slot": slot}
        if data["revision"] == 0:
            row, _ = locked.get_or_create(**lookup)
        else:
            row = locked.filter(**lookup).first()
        if row is None:
            return JsonResponse({"error": "Element versiyasi mavjud emas."}, status=409)
        if row.revision != data["revision"]:
            return JsonResponse({"error": "Boshqa tahrir saqlandi. Sahifani yangilang."}, status=409)
        row.settings = data["settings"]
        row.revision += 1
        row.save()
        assets = re.findall(r'"/backend/editor/images/([0-9]{1,18})/"', json.dumps(row.settings))
        SiteImage.objects.filter(pk__in=assets).update(released=True)
        ElementRevision.objects.create(element=row, number=row.revision, settings=row.settings, author=request.user)
    return JsonResponse({"revision": row.revision})


@require_POST
def upload(request):
    if not can_edit(request):
        return JsonResponse({"error": "Tahrirlash huquqi kerak."}, status=403)
    file = request.FILES.get("image")
    if not file or file.size > 10 * 1024 * 1024:
        return JsonResponse({"error": "10 MB gacha rasm tanlang."}, status=400)
    try:
        with Image.open(file, formats=("PNG", "JPEG", "WEBP", "GIF")) as image:
            if image.width * image.height > 20000000:
                raise ValueError
            output = BytesIO()
            ImageOps.exif_transpose(image).convert("RGBA").save(output, "WEBP", quality=90)
    except (ValueError, OSError, UnidentifiedImageError, Image.DecompressionBombError):
        return JsonResponse({"error": "PNG, JPEG, GIF yoki WebP rasm tanlang."}, status=400)
    asset = SiteImage.objects.create(name=file.name[:180], data=output.getvalue())
    return JsonResponse({"url": f"/backend/editor/images/{asset.pk}/"})


@require_GET
def image(request, pk):
    allowed = SiteImage.objects.all()
    if not can_edit(request) and not SectionContent.objects.filter(image_id=pk, published=True).exists():
        allowed = allowed.filter(released=True)
    return HttpResponse(bytes(get_object_or_404(allowed, pk=pk).data), content_type="image/webp")
