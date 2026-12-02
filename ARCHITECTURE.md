# Architecture

A request reaches Gunicorn and Django. The route registry in portal/routes.py maps each section to its translated names, record model and optional news channel. portal/public.py resolves published records, bounds page size and renders a Django template with escaped JSON. React mounts the interface using those results. Language, sort, search and pagination are addressable by URL and survive reloads. Keyboard navigation uses native controls.

content/views.py serves the compatibility JSON endpoints and the shared search query. Titles and previews fall back to Uzbek where translations are absent. Record search matches the selected language and programme codes. The database is the source of truth. WhiteNoise serves built assets. The application sends no-store and requires no Redis, CDN or external content API.

## Authoring

Django admin manages structured records and group permissions. SectionContent holds ordered translated material, optional destination and optional managed image. Record publication is explicit. The visual editor applies page or shared overrides by stable slot and language. A session-authenticated POST checks permission, CSRF and revision, locks the element, and commits its new value and history together. A stale write returns 409. Reset saves another revision. Visual saves are effective immediately. Structured content has a separate publication flag.

SiteImage stores normalized WebP bytes. Editors can preview new uploads; public access begins when a visual save references the image or a published section uses it. A visual release persists until withdrawn by the operator. PostgreSQL backups include the image data.

## Operations

A readiness request queries PostgreSQL. Structured request logs record the route, result and elapsed time. Migrations are additive for existing data. Historical rows start unpublished and require editorial review. Site-wide layout logic and migrations are maintained in source code.
