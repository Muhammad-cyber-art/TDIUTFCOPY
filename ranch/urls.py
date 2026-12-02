from django.contrib import admin
from django.contrib.sitemaps.views import sitemap
from portal import public
from portal.routes import DETAIL, SECTIONS
from portal.sitemaps import Pages, Records
from django.urls import path, re_path
from django.views.decorators.http import require_safe

from content import editor, views
from content.catalog import COLLECTIONS
from content.models import Article, News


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
    path("health/ready/", public.health),
    path("search", public.search_page),
    path("robots.txt", public.robots),
    path("sitemap.xml", sitemap, {"sitemaps": {"pages": Pages, **{
        key: Records(key, model) for key, (_, model) in DETAIL.items()
    }}}),
    path("", public.frontend),
]
urlpatterns += [re_path(rf"^{key}/?$", public.frontend, {"section": key}) for key in SECTIONS if key]
urlpatterns += [re_path(rf"^{key}/(?P<pk>[0-9]+)/?$", public.frontend, {"section": key}) for key in DETAIL]


def handler404(request, exception):
    return public.error_response(request, 404)


def handler500(request):
    return public.error_response(request, 500)
