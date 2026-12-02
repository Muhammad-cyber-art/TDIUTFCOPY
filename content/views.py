from django.core.paginator import Paginator, InvalidPage
from django.db.models import Q
from django.http import Http404, JsonResponse
from django.shortcuts import get_object_or_404
from django.views.decorators.http import require_safe

from .models import News, Article, Department, DepartmentMember, DayProgram, EveningProgram, MastersProgram


def public_fields(model):
    return [field.name for field in model._meta.concrete_fields if field.name not in {"position", "published"}]


@require_safe
def collection(request, model):
    rows = model.objects.filter(published=True).values(*public_fields(model))
    if model is News:
        paginator = Paginator(rows, 10)
        try:
            page = paginator.page(request.GET.get("page", 1))
        except InvalidPage as exc:
            raise Http404 from exc
        def link(number):
            return request.build_absolute_uri(f"{request.path}?page={number}")
        return JsonResponse({
            "count": paginator.count,
            "next": link(page.next_page_number()) if page.has_next() else None,
            "previous": link(page.previous_page_number()) if page.has_previous() else None,
            "results": list(page.object_list),
        })
    return JsonResponse(list(rows), safe=False)


@require_safe
def detail(request, model, pk):
    return JsonResponse(get_object_or_404(model.objects.filter(published=True).values(*public_fields(model)), pk=pk))


@require_safe
def department_members(request, pk):
    get_object_or_404(Department, pk=pk, published=True)
    rows = DepartmentMember.objects.filter(category_id=pk, published=True).values(*public_fields(DepartmentMember))
    return JsonResponse(list(rows), safe=False)


@require_safe
def search(request):
    query = request.GET.get("q", "").strip()
    language = request.GET.get("lang", "uz")
    if language not in ("uz", "ru", "en") or len(query) > 100:
        return JsonResponse({"error": "Invalid search parameters"}, status=400)
    return JsonResponse({"results": find_matches(query, language)})


def find_matches(query, language):
    results = []
    if len(query) >= 2:
        sources = (
            (News, "title", "/news/{}", "news"),
            (Article, "title", "/qqk/{}", "article"),
            (Department, "name", "/department/{}", "department"),
            (DayProgram, "name", "/kunduzgi", "fullTime"),
            (EveningProgram, "name", "/sirtqi", "correspondence"),
            (MastersProgram, "name", "/magistratura", "master"),
        )
        for model, field, route, kind in sources:
            title = f"{field}_{language}"
            match = Q(**{f"{title}__icontains": query})
            if kind in ("fullTime", "correspondence", "master"):
                match |= Q(code__icontains=query)
            for pk, label in model.objects.filter(match, published=True).values_list("pk", title)[:8]:
                results.append({"title": label, "url": route.format(pk), "kind": kind, "id": pk})
    return results
