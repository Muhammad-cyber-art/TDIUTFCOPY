import json
import logging
import time


class RequestTiming:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        start = time.monotonic()
        response = self.get_response(request)
        match = getattr(request, "resolver_match", None)
        logging.getLogger("portal.requests").info(json.dumps({
            "event": "request", "route": str(match.route) if match else None,
            "method": request.method, "status": response.status_code,
            "elapsed_ms": round(1000 * (time.monotonic() - start), 1),
        }))
        return response
