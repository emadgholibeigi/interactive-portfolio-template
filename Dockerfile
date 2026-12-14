# syntax=docker/dockerfile:1
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1 \
    PIP_NO_CACHE_DIR=1 \
    GUNICORN_CMD_ARGS="--workers=2 --threads=4 --timeout=60 --access-logfile=- --error-logfile=-"

RUN groupadd --system app \
    && useradd --system --gid app --create-home --home-dir /home/app app \
    && mkdir -p /app/data \
    && chown -R app:app /app

WORKDIR /app

COPY requirements.txt ./
RUN python -m pip install --no-cache-dir --requirement requirements.txt

COPY --chown=app:app . .

USER app

# Static assets are fingerprinted during the image build. Database migrations
# are intentionally a separate release step and never run while building.
RUN python manage.py collectstatic --noinput

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
    CMD ["python", "-c", "import http.client, os; host = os.environ.get('DJANGO_ALLOWED_HOSTS', 'localhost').split(',')[0].strip() or 'localhost'; connection = http.client.HTTPConnection('127.0.0.1', 8000, timeout=2); connection.request('GET', '/healthz/', headers={'Host': host, 'X-Forwarded-Proto': 'https'}); response = connection.getresponse(); connection.close(); raise SystemExit(0 if response.status == 200 else 1)"]

CMD ["sh", "-c", "python -m gunicorn config.wsgi:application --bind 0.0.0.0:${PORT:-8000}"]
