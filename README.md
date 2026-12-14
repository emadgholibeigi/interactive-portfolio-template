# Interactive Portfolio Template

A bilingual Persian and English portfolio starter built with Django and Three.js. It combines a conventional, accessible portfolio page with an optional interactive 3D city. The starter profile is intentionally blank so you can add only information and media you choose to publish.

![Interactive city visual](portfolio/static/portfolio/assets/smart-city-v3.png)

## Features

- Persian right-to-left and English left-to-right pages
- Classic portfolio view alongside an optional 3D city experience
- Editable portfolio content in `portfolio/content.py`
- Django health endpoint at `/healthz/`
- Static asset serving with WhiteNoise and optional Docker deployment
- Three.js assets vendored locally for the interactive view

## Requirements

- Python 3.12
- Node.js 18 or newer with npm
- Docker, optional

## Run locally

```bash
python3 -m venv .venv
. .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
npm ci
npm run vendor
python manage.py migrate
python manage.py runserver
```

Open `http://127.0.0.1:8000/fa/` for Persian or `http://127.0.0.1:8000/en/` for English. Edit `portfolio/content.py` to add your own portfolio content.

## Configuration and deployment

For deployment, set `DJANGO_DEBUG=False`, provide a strong `DJANGO_SECRET_KEY` through your hosting provider's secret manager, and configure `DJANGO_ALLOWED_HOSTS` and `DJANGO_CSRF_TRUSTED_ORIGINS` for your domain. The application raises a configuration error if production mode has no secret key. Never commit `.env` files, credentials, private media, database files, or model and build artifacts.

Build the container with:

```bash
docker build -t interactive-portfolio-template .
```

Run migrations as a release step before starting the container. The image serves the app with Gunicorn and exposes a health check at `/healthz/`.

## Routes

- `/` redirects to the default language page.
- `/fa/` renders the Persian portfolio.
- `/en/` renders the English portfolio.
- `/healthz/` reports application readiness.

## Third-party software and project license

The checked-in Three.js distribution is version 0.171.0 and retains its MIT license header. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). This repository does not currently declare a license for the portfolio template itself.
