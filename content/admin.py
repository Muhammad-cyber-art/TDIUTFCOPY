from django.contrib import admin

from .reporting import export_catalog
from .catalog import COLLECTIONS
from .models import DepartmentMember

admin.site.site_header = "Ochiq Kampus · Boshqaruv"
for model in (*COLLECTIONS.values(), DepartmentMember):
    names = {field.name for field in model._meta.fields}
    search = [field for field in ("name_uz", "title_uz", "title", "full_name_uz", "code") if field in names]
    admin.site.register(model, actions=[export_catalog], search_fields=search, list_filter=("published",), list_per_page=30)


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


from django import forms
from portal.routes import SECTIONS
from .models import SectionContent


class SectionForm(forms.ModelForm):
    section = forms.ChoiceField(choices=[(key or "home", spec.labels[0]) for key, spec in SECTIONS.items() if not spec.alias])

    class Meta:
        model = SectionContent
        fields = "__all__"


@admin.register(SectionContent)
class SectionAdmin(admin.ModelAdmin):
    actions = [export_catalog]
    form = SectionForm
    list_display = ("__str__", "section", "published", "position")
    list_filter = ("section", "published")
    search_fields = ("title_uz", "title_ru", "title_en")
