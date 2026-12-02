# Release verification

Local candidate tested against PostgreSQL 16, Python 3.12 and headless Chromium. Django created a disposable test database. Browser tests used two independent authenticated/anonymous sessions and a real HTTP test server.

| Command or exercise | Observed outcome |
|---|---|
| python manage.py test content qa.browser --noinput | 11 tests passed in 5.070 seconds |
| python manage.py makemigrations --check --dry-run | No changes detected |
| python manage.py check --deploy with production environment and explicit hostname | No issues |
| npm run build | JavaScript, CSS and third-party license file generated |
| npm audit; pip-audit --no-deps --disable-pip -r requirements.lock | Zero reported dependency advisories in both final scans |
| docker compose --profile web config --quiet | Configuration validated |
| docker build using BuildKit and the local registry CA secret | Built campus-portal:rc |
| Running image, UID 999, two Gunicorn workers | Home, admin login, JS, CSS and readiness returned 200; unknown route returned 404 |
| pg_dump and pg_restore --single-transaction into a separate database | Restored original seeded guide was readable |

Browser coverage includes 360, 768 and 1440 pixel widths, no horizontal overflow, an English-language search and detail navigation, staff login, an on-page edit and its visibility in a fresh reader request. The database contained the edit revision. Backend cases cover draft visibility, category separation, route inventory, sitemap exclusion, pagination, sort, permissions, CSRF, revision conflicts, reset history, login limiting, upload validation, WebP conversion and publication.

During verification, a test originally accessed Django's synchronous ORM inside the browser driver's event loop. The assertion was moved outside that context and the suite rerun. Initial image builds exhausted the local Docker layer storage. The final build reduced layer duplication, used a trusted CA and passed a running-container smoke check.

## Measurements

The old JavaScript asset was 769,283 bytes and the replacement is 233,320 bytes. CSS decreased from 124,096 to 4,143 bytes. Sizes are uncompressed. For the running candidate container, 20 sequential local requests per route after warmup produced the following timings.

| Route | Median | 95th percentile |
|---|---:|---:|
| / | 12.0 ms | 20.4 ms |
| /search?lang=en&q=campus | 14.2 ms | 15.4 ms |
| /health/ready/ | 7.1 ms | 7.8 ms |

Production-scale load, WAN latency, Safari/Firefox, screen-reader review, remote CI and live ingress have not been verified. The small seeded dataset and loopback measurements cannot establish a production capacity target.
