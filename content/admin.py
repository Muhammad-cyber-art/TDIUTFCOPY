from django.contrib import admin

from .catalog import COLLECTIONS
from .models import DepartmentMember

admin.site.site_header = "UTU Ranch · Boshqaruv"
for model in (*COLLECTIONS.values(), DepartmentMember):
    names = {field.name for field in model._meta.fields}
    search = [field for field in ("name_uz", "title_uz", "title", "full_name_uz", "code") if field in names]
    admin.site.register(model, search_fields=search, list_per_page=30)


from .models import ElementRevision, PageElement


class HistoryAdmin(admin.ModelAdmin):
    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(ElementRevision)
class RevisionAdmin(HistoryAdmin):
    list_display = ("element", "number", "author", "created")
    list_select_related = ("element", "author")
    search_fields = ("element__scope", "element__slot", "author__username")


@admin.register(PageElement)
class PageElementAdmin(HistoryAdmin):
    list_display = ("scope", "slot", "language", "revision")
    list_filter = ("scope", "language")
    search_fields = ("slot",)
