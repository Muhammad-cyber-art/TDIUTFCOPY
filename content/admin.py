from django.contrib import admin

from .catalog import COLLECTIONS
from .models import DepartmentMember

admin.site.site_header = "UTU Ranch · Boshqaruv"
for model in (*COLLECTIONS.values(), DepartmentMember):
    names = {field.name for field in model._meta.fields}
    search = [field for field in ("name_uz", "title_uz", "title", "full_name_uz", "code") if field in names]
    admin.site.register(model, search_fields=search, list_per_page=30)
