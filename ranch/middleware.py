from datetime import timedelta

from django.db import transaction
from django.http import HttpResponse
from django.utils import timezone
from django.utils.crypto import salted_hmac

from content.models import LoginWindow


class NoStore:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        response["Cache-Control"] = "no-store"
        if request.path.startswith(("/admin/", "/backend/")) or "editor" in request.GET:
            response["X-Robots-Tag"] = "noindex, nofollow"
        if not request.path.startswith("/admin/"):
            response["Content-Security-Policy"] = (
                "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; "
                "img-src 'self' https:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'"
            )
        return response


class LoginLimit:
    """Reserve an attempt before password hashing. Counters are shared across workers."""
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if request.path == "/admin/login/" and request.method == "POST":
            fingerprint = salted_hmac("login-peer", request.META.get("REMOTE_ADDR", ""), algorithm="sha256").hexdigest()
            now = timezone.now()
            window = timedelta(minutes=10)
            with transaction.atomic():
                bucket, _ = LoginWindow.objects.select_for_update().get_or_create(
                    fingerprint=fingerprint, defaults={"started": now})
                if bucket.started + window <= now:
                    bucket.started, bucket.attempts = now, 0
                if bucket.attempts >= 20:
                    response = HttpResponse("Too many sign-in attempts.", status=429)
                    response["Retry-After"] = str(max(1, int((bucket.started + window - now).total_seconds())))
                    return response
                bucket.attempts += 1
                bucket.save(update_fields=["started", "attempts"])
        return self.get_response(request)
