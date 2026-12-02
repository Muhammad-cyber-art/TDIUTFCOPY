# Candidate change log

## Ochiq Kampus release candidate

- Replaced the recovered public bundle and old media with an independently implemented multilingual portal.
- Centralized routing, added editorial sections, publication controls, categorized news, database search, canonical metadata, sitemap, response status handling and a readiness endpoint.
- Updated the authenticated visual editor to use portal-specific slots and retained revision history, conflict detection and validated uploads.
- Added three additive migrations, PostgreSQL-backed login throttling, production security settings and structured request logs.
- Locked runtime dependencies and added a non-root container, Compose profile, CI workflow, browser regression coverage and operator documentation.

Existing visual overrides use their previous slot names. Reapply reviewed overrides to the corresponding elements in the new layout. Imported records start as drafts. The candidate intentionally ships without legacy identity or institutional claims.
