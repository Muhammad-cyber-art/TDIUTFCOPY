from django.contrib.auth import get_user_model
from django.test import TestCase
from content.models import News, SectionContent, SiteImage
from portal.routes import SECTIONS


class PublicationTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.public = News.objects.create(title_uz="Ochiq xabar", title_en="Campus update", published=True, channel="events")
        cls.private = News.objects.create(title_uz="Tahrir xabari")

    def test_visibility_across_entry_points(self):
        for path in ("/newsAll", "/backend/news/yangiliklar/", "/sitemap.xml", "/search?q=xabar", "/backend/search/?q=xabar"):
            response = self.client.get(path)
            self.assertEqual(response.status_code, 200)
            self.assertNotContains(response, self.private.title_uz)
        self.assertContains(self.client.get("/newsAll"), self.public.title_uz)
        self.assertEqual(self.client.get(f"/news/{self.private.pk}").status_code, 404)
        self.assertEqual(self.client.get(f"/backend/news/yangiliklar/{self.private.pk}/").status_code, 404)
        self.assertNotContains(self.client.get("/sitemap.xml"), f"/news/{self.private.pk}<")
        self.assertContains(self.client.get("/publicNews?lang=en"), "Campus update")
        self.assertNotContains(self.client.get("/xalqaroNews"), self.public.title_uz)
        self.assertEqual(self.client.get("/search?q=xabar")["X-Robots-Tag"], "noindex")

    def test_routes_and_assets(self):
        for route, spec in SECTIONS.items():
            with self.subTest(route=route):
                response = self.client.get("/" + route, follow=True)
                self.assertContains(response, "Ochiq Kampus")
        self.assertEqual(self.client.get("/static/js/main.a37272db.js").status_code, 404)
        self.assertContains(self.client.get("/robots.txt"), "Disallow: /admin/")
        self.assertEqual(self.client.get("/health/ready/").json()["status"], "ok")
        self.assertEqual(self.client.get("/newsAll?page=300").status_code, 404)

    def test_pagination_and_sort(self):
        for i in range(15):
            News.objects.create(title_uz=f"A {i:02}", published=True)
        data = self.client.get("/newsAll?sort=name&page=2").context["data"]
        self.assertEqual(data["pager"], {"count": 16, "total": 2, "current": 2})
        self.assertEqual(data["items"][0]["title"], "A 12")

    def test_image_publication(self):
        asset = SiteImage.objects.create(name="test", data=b"fixture")
        url = f"/backend/editor/images/{asset.pk}/"
        self.assertEqual(self.client.get(url).status_code, 404)
        SectionContent.objects.create(section="home", image=asset, published=True)
        self.assertEqual(self.client.get(url).status_code, 200)

    def test_shared_login_limit(self):
        from django.utils import timezone
        from django.utils.crypto import salted_hmac
        from content.models import LoginWindow
        key = salted_hmac("login-peer", "127.0.0.1", algorithm="sha256").hexdigest()
        LoginWindow.objects.create(fingerprint=key, started=timezone.now(), attempts=20)
        response = self.client.post("/admin/login/", {})
        self.assertEqual(response.status_code, 429)
        self.assertIn("Retry-After", response.headers)

    def test_login_logout_and_staff_permissions(self):
        user = get_user_model().objects.create_user("restricted", password="test-account", is_staff=True)
        self.client.force_login(user)
        self.assertEqual(self.client.get("/admin/editor/").status_code, 403)
        self.client.post("/admin/logout/")
        self.assertEqual(self.client.get("/admin/editor/").status_code, 302)
