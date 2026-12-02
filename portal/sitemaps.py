from django.contrib.sitemaps import Sitemap
from .routes import SECTIONS


class Pages(Sitemap):
    def items(self):
        return [key for key, spec in SECTIONS.items() if not spec.alias]

    def location(self, item):
        return "/" + item


class Records(Sitemap):
    def __init__(self, prefix, model):
        self.prefix = prefix
        self.model = model

    def items(self):
        return self.model.objects.filter(published=True).values_list("pk", flat=True)

    def location(self, item):
        return f"/{self.prefix}/{item}"
