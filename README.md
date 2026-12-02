# Ochiq Kampus

Ochiq Kampus is an independently designed university information portal in Uzbek, Russian and English. Visitors can search the directory, browse programmes and read published announcements. Editors sign in at `/admin/editor/` to change text, menus and images on the page. The structured content dashboard is at `/admin/`.

## Run locally

Use Docker Compose v2 with BuildKit. Copy `.env.example` to a private `.env`. Generate separate random values for DJANGO_SECRET_KEY and POSTGRES_PASSWORD, then run these commands from the repository root.

```sh
docker compose --profile web build web
docker compose --profile web run --rm web python manage.py migrate
docker compose --profile web run --rm web python manage.py createsuperuser
docker compose --profile web up -d
curl --fail http://127.0.0.1:3000/health/ready/
```

Open the local server on port 3000. The first migration seeds an original multilingual directory guide. Publish approved information from the dashboard. Content, visual changes, revisions, sessions and uploaded images are stored in PostgreSQL. Set WEB_PORT to select another local port.

See DEPLOYMENT.md for native development and recovery, FEATURE_MATRIX.md for supported workflows, and PRODUCT_STATUS.md for release gates.
