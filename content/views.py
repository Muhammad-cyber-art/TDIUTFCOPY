from django.core.paginator import Paginator, InvalidPage
from django.http import Http404, JsonResponse
from django.shortcuts import get_object_or_404
from django.views.decorators.http import require_safe

from .models import News, Article, Department, DepartmentMember


def public_fields(model):
    return [field.name for field in model._meta.concrete_fields if field.name != "position"]


@require_safe
def collection(request, model):
    rows = model.objects.values(*public_fields(model))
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
    return JsonResponse(get_object_or_404(model.objects.values(*public_fields(model)), pk=pk))


@require_safe
def department_members(request, pk):
    get_object_or_404(Department, pk=pk)
    rows = DepartmentMember.objects.filter(category_id=pk).values(*public_fields(DepartmentMember))
    return JsonResponse(list(rows), safe=False)
