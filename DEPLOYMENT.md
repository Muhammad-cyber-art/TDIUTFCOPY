# Deployment and recovery

## Configuration

Create a private environment file and supply independent random secrets. For example, generate each secret with `python -c 'import secrets; print(secrets.token_urlsafe(64))'` on the operator's own machine. Keep file permissions at 0600 and exclude it from source control and backups shared with developers.

| Setting | Value |
|---|---|
| DJANGO_SECRET_KEY | Private Django signing key, at least 50 characters in production |
| POSTGRES_PASSWORD | Private password for the application's database role |
| POSTGRES_DB, POSTGRES_USER, POSTGRES_HOST, POSTGRES_PORT | Database name, role and network endpoint. The Compose web service overrides its endpoint to db on port 5432 |
| ALLOWED_HOSTS | Comma-separated hostnames, without schemes or wildcards in production |
| DJANGO_ENV | development locally; production for TLS deployments |
| CSRF_TRUSTED_ORIGINS | Exact approved HTTPS origins where required |
| TRUST_TLS_PROXY | 1 only behind a private reverse proxy that overwrites X-Forwarded-Proto |
| WEB_PORT | Optional host loopback port for Compose, defaults to 3000 |

## Compose

Follow README.md for build, migration, first account and start. Use a dedicated Compose project name, database, role and volume for each environment. Run migrations once per release before serving traffic. For a private build network with a custom CA, BuildKit accepts `docker build --secret id=ca,src=/path/to/ca-bundle.pem -t campus-portal:rc .`. Secrets stay out of image layers.

## Native development

Use Python 3.12, Node 24 and PostgreSQL 16. After preparing .env, run from the repository root.

```sh
docker compose up -d db
python -m venv .venv
. .venv/bin/activate
pip install -r requirements.lock
(cd frontend && npm ci && npm run build)
set -a
. ./.env
set +a
python manage.py migrate
python manage.py collectstatic --noinput
python manage.py createsuperuser
gunicorn --bind 127.0.0.1:3000 ranch.wsgi:application
```

Assign staff and content model permissions through Django admin. Visual editors require content.change_pageelement. An authorized administrator can reset a staff password in Django admin or using manage.py changepassword. No email reset provider is configured.

## Production acceptance and monitoring

Terminate TLS at a trusted ingress, preserve the intended Host, strip client-supplied forwarding headers and restrict upstream access. The production profile sets one-year HSTS with includeSubDomains and preload directives. Confirm HTTPS support across the domain before adoption. Run `python manage.py check --deploy` with production settings. Verify HTTPS login, logout, editing and cross-session publication against the intended domain. Review the readiness endpoint through the proxy. Record structured request logs, monitor 5xx and latency, and alert on readiness loss, disk usage and backup age. Set log and backup retention with the operator. Schedule Django clearsessions. Review expired login windows as part of database maintenance.

## Backup and rollback

Use PostgreSQL's client tools with operator-managed credentials. Before migration, create a protected archive and verify it against a separate empty database. Example commands assume PGSERVICE or equivalent connection settings and the two distinct database names shown.

```sh
umask 077
pg_dump -Fc -d campus -f campus-release.dump
createdb campus_restore_verify
pg_restore --exit-on-error --single-transaction -d campus_restore_verify campus-release.dump
psql -d campus_restore_verify -c 'SELECT count(*) FROM content_sectioncontent'
```

Encrypt archives in storage and restrict access. Attach a private app instance to the restored database and check published content and authorized editing. Exercise recovery with production-sized data to establish recovery targets. For an application rollback, switch to a previously verified compatible release. For a data rollback, restore into a separate database, validate it, then coordinate an authorized connection switch. Avoid reversing migrations on a live database.
