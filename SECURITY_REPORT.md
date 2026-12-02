# Security report

Django enforces password hashing, password validators, staff login, model permissions and CSRF. Visual saves and uploads require an authenticated editor with the change permission. Administrative data and editor responses are marked noindex. The application never requests student credentials.

Twenty login POSTs per TCP peer per ten-minute window are allowed before the limiter returns 429. PostgreSQL stores a keyed peer fingerprint and serializes increments. Behind a single proxy, users may share a bucket. Configure ingress limits appropriate to the real network; avoid trusting client-supplied forwarding headers.

The CMS validates setting names, types, sizes, URL schemes and image dimensions. Image uploads up to 10 MB and 20 million pixels are decoded and re-encoded as WebP. The public renderer sanitizes rich text. CSV export neutralizes spreadsheet formula prefixes. Public responses apply a self-hosted script policy. Production enables secure cookies, HTTPS redirection and HSTS. Keep the database and Gunicorn behind a trusted ingress.

Visual revisions retain editor attribution. A released image URL can remain publicly readable after removing it from the page. To withdraw it, remove published references and clear the release flag using authorized database administration. Review existing records, links and media rights before publication. Limit database access and incremental backup access because backups include CMS history and image bytes.

Dependency checks cover known advisories at scan time. Independent penetration testing, institutional identity management, production telemetry and infrastructure security review have not been performed.
