"""Run with the Django test runner against its isolated temporary PostgreSQL database."""
import os
import secrets
from django.contrib.auth import get_user_model
from django.test import LiveServerTestCase, override_settings
from playwright.sync_api import sync_playwright, expect

from content.models import ElementRevision, News


@override_settings(ALLOWED_HOSTS=["localhost", "127.0.0.1", "testserver"])
class BrowserWorkflow(LiveServerTestCase):
    def test_reader_and_editor(self):
        secret = secrets.token_urlsafe(24)
        get_user_model().objects.create_superuser("editor", password=secret)
        news = News.objects.create(published=True, title_en="Reading rooms", title_uz="O‘quv zallari")
        with sync_playwright() as driver:
            browser = driver.chromium.launch(executable_path=os.getenv("CHROMIUM_BIN") or None)
            reader = browser.new_page()
            errors = []
            reader.on("pageerror", lambda error: errors.append(str(error)))
            for width in (360, 768, 1440):
                reader.set_viewport_size({"width": width, "height": 850})
                reader.goto(self.live_server_url + "/?lang=en")
                expect(reader.get_by_role("heading", name="Campus guide")).to_be_visible()
                banner = reader.locator(".ranch-scene")
                expect(banner.locator(".ranch-building").first).to_be_visible()
                reader.wait_for_function("Array.from(document.querySelectorAll('.ranch-scene img')).every(img => img.naturalWidth > 0)")
                banner.get_by_role("button", name="Night").click()
                expect(banner.get_by_role("button", name="Night")).to_have_attribute("aria-pressed", "true")
                self.assertTrue(reader.evaluate("document.documentElement.scrollWidth <= innerWidth"))
            reader.get_by_role("searchbox").fill("Reading")
            reader.get_by_role("button", name="Search", exact=True).click()
            reader.get_by_role("link", name="Read more").first.click()
            expect(reader).to_have_url(self.live_server_url + f"/news/{news.pk}?lang=en")
            admin = browser.new_page()
            admin.goto(self.live_server_url + "/admin/editor/")
            admin.locator("#id_username").fill("editor")
            admin.locator("#id_password").fill(secret)
            admin.locator('[type="submit"]').click()
            admin.locator('h1[data-edit-slot]').click()
            panel = admin.get_by_role("complementary", name="Sayt muharriri")
            panel.get_by_label("Matn", exact=True).fill("Sinov sarlavhasi")
            panel.get_by_role("button", name="Saqlash", exact=True).click()
            expect(panel.get_by_role("status")).to_have_text("Saqlandi.")
            reader.goto(self.live_server_url)
            expect(reader.get_by_role("heading", name="Sinov sarlavhasi")).to_be_visible()
            self.assertEqual(errors, [])
            browser.close()
        self.assertEqual(ElementRevision.objects.count(), 1)
