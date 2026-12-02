from django.contrib.auth import get_user_model
from django.test import Client, TestCase

from .models import ElementRevision, PageElement


class EditorTests(TestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_superuser("editor", password="only-for-this-test")
        self.client.force_login(self.user)
        self.payload = {"scope": "/newsAll", "slot": "portal/title", "language": "uz",
                        "revision": 0, "settings": {"texts": {"0": "Yangiliklar"}}}

    def save(self, client, payload):
        return client.post("/backend/editor/save/", payload, content_type="application/json")

    def test_concurrent_edit_and_reset_preserve_history(self):
        self.assertEqual(self.save(self.client, self.payload).json()["revision"], 1)
        self.assertEqual(self.save(self.client, self.payload).status_code, 409)
        self.assertEqual(PageElement.objects.get().settings, self.payload["settings"])
        reset = dict(self.payload, revision=1, settings={})
        self.assertEqual(self.save(self.client, reset).json()["revision"], 2)
        self.assertEqual(list(ElementRevision.objects.values_list("settings", flat=True)), [{}, self.payload["settings"]])

    def test_permissions_and_csrf(self):
        anonymous = Client()
        self.assertEqual(self.save(anonymous, self.payload).status_code, 403)
        staff = get_user_model().objects.create_user("reader", is_staff=True)
        anonymous.force_login(staff)
        self.assertEqual(self.save(anonymous, self.payload).status_code, 403)
        browser = Client(enforce_csrf_checks=True)
        browser.force_login(self.user)
        self.assertEqual(self.save(browser, self.payload).status_code, 403)
        self.assertFalse(PageElement.objects.exists())

    def test_link_and_image_validation(self):
        for settings in ({"href": "javascript:alert(1)"}, {"icons": {"0": "data:text/html,invalid"}}):
            self.assertEqual(self.save(self.client, dict(self.payload, settings=settings)).status_code, 400)
        self.assertFalse(PageElement.objects.exists())

    def test_upload_publication_roundtrip(self):
        from io import BytesIO
        from PIL import Image
        from django.core.files.uploadedfile import SimpleUploadedFile

        endpoint = "/backend/editor/upload/"
        self.assertEqual(Client().post(endpoint).status_code, 403)
        bad_file = SimpleUploadedFile("bad.png", b"invalid image")
        self.assertEqual(self.client.post(endpoint, {"image": bad_file}).status_code, 400)
        contents = BytesIO()
        Image.new("RGB", (4, 3)).save(contents, format="PNG")
        photo = SimpleUploadedFile("sample.png", contents.getvalue(), content_type="image/png")
        result = self.client.post(endpoint, {"image": photo})
        self.assertEqual(result.status_code, 200)
        address = result.json()["url"]
        self.assertEqual(Client().get(address).status_code, 404)
        self.assertEqual(self.save(self.client, dict(self.payload, settings={"src": address})).status_code, 200)
        response = Client().get(address)
        self.assertEqual(response["Content-Type"], "image/webp")
        with Image.open(BytesIO(response.content)) as saved:
            self.assertEqual(saved.size, (4, 3))
