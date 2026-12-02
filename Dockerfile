FROM node:24-bookworm-slim AS frontend
WORKDIR /source/frontend
RUN --mount=type=bind,source=frontend,target=/input,ro --mount=type=secret,id=ca \
    cp -R /input/. . && \
    if [ -f /run/secrets/ca ]; then export NODE_EXTRA_CA_CERTS=/run/secrets/ca; fi && \
    npm ci --no-audit --no-fund && npm run build

FROM python:3.12-slim-bookworm
ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1
WORKDIR /app
RUN --mount=type=bind,from=frontend,source=/source/delivery,target=/assets,ro --mount=type=bind,source=.,target=/input,ro --mount=type=secret,id=ca \
    if [ -f /run/secrets/ca ]; then export PIP_CERT=/run/secrets/ca; fi && \
    pip install --no-cache-dir -r /input/requirements.lock && \
    cp -R /input/manage.py /input/ranch /input/portal /input/content . && \
    cp -R /assets delivery && chmod -R a+rX /app && useradd --system campus && \
    DJANGO_SECRET_KEY=build-only POSTGRES_PASSWORD=build-only python manage.py collectstatic --noinput
USER campus
EXPOSE 3000
CMD ["gunicorn","--bind","0.0.0.0:3000","--workers","2","--error-logfile","-","ranch.wsgi:application"]
