import csv

from django.contrib import admin
from django.http import HttpResponse


@admin.action(description="Tanlangan yozuvlarni CSV sifatida olish", permissions=["view"])
def export_catalog(modeladmin, request, queryset):
    response = HttpResponse(content_type="text/csv; charset=utf-8")
    response["Content-Disposition"] = f'attachment; filename="{queryset.model._meta.model_name}.csv"'
    writer = csv.writer(response)
    fields = [f.name for f in queryset.model._meta.concrete_fields if f.name in
              {"id", "title", "title_uz", "title_ru", "title_en", "name_uz", "name_ru", "name_en", "code", "published", "position"}]
    writer.writerow(fields)
    for row in queryset.values_list(*fields).iterator(chunk_size=500):
        writer.writerow(["'" + v if isinstance(v, str) and v.lstrip().startswith(("=", "+", "-", "@")) else v for v in row])
    return response
