from django.conf import settings
from django.contrib import admin
from django.http import FileResponse
from django.urls import path, re_path
from django.views.decorators.http import require_safe

from content import editor, views
from content.catalog import COLLECTIONS
from content.models import Article, News


@require_safe
def frontend(request, **kwargs):
    return FileResponse((settings.BASE_DIR / "dist/index.html").open("rb"), content_type="text/html; charset=utf-8")


urlpatterns = [
    path("admin/editor/", editor.editor_entry, name="site_editor"),
    path("backend/search/", views.search),
    path("backend/editor/config/", editor.configuration),
    path("backend/editor/save/", editor.save_element),
    path("backend/editor/upload/", editor.upload),
    path("backend/editor/images/<int:pk>/", editor.image),
    path("admin/", admin.site.urls),
    *[path(f"backend/{route}/", views.collection, {"model": model}) for route, model in COLLECTIONS.items()],
    re_path(r"^backend/news/yangiliklar/(?P<pk>[0-9]+)/?$", views.detail, {"model": News}),
    re_path(r"^backend/news/maqolalar/(?P<pk>[0-9]+)/?$", views.detail, {"model": Article}),
    path("backend/category/kafedrakontent/by-kafedra/<int:pk>/", views.department_members),
    path("", frontend),
    re_path(r"^(?:news|qqk|department)/[0-9]+/?$", frontend),
]
urlpatterns += [
    re_path(rf"^{page.parent.name}/?$", frontend)
    for page in (settings.BASE_DIR / "dist").glob("*/index.html")
]
