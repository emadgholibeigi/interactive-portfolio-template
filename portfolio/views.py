"""Public views for the bilingual portfolio."""

import json
from collections.abc import Mapping

from django.http import JsonResponse
from django.shortcuts import render
from django.templatetags.static import static
from django.urls import reverse
from django.utils import translation
from django.views.decorators.http import require_safe

from .content import get_resume_context


SUPPORTED_LANGUAGES = {"fa", "en"}


def _request_language(request) -> str:
    language = getattr(request, "LANGUAGE_CODE", None) or translation.get_language()
    language = (language or "fa").split("-", maxsplit=1)[0].lower()
    return language if language in SUPPORTED_LANGUAGES else "fa"


def home(request):
    """Render the complete resume in the language selected by the URL."""

    language = _request_language(request)
    resume_context = get_resume_context(language)
    if not isinstance(resume_context, Mapping):
        raise TypeError("get_resume_context() must return a mapping")

    localized_paths = {}
    for supported_language in SUPPORTED_LANGUAGES:
        with translation.override(supported_language):
            localized_paths[supported_language] = reverse("portfolio:home")

    alternate_language = "en" if language == "fa" else "fa"
    alternate_url = localized_paths[alternate_language]
    canonical_url = request.build_absolute_uri(localized_paths[language])

    skills = [
        skill["name"]
        for group in resume_context.get("skills", [])
        for skill in group.get("items", [])
        if isinstance(skill, Mapping) and skill.get("name")
    ]
    structured_data = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": resume_context.get("meta", {}).get("title", ""),
        "inLanguage": language,
    }

    # Keep the complete localized payload under one explicit key so the same
    # object can feed semantic HTML and Django's safe ``json_script`` bridge.
    # Request-owned locale values stay outside that object and cannot be
    # overridden by content data.
    context = {
        "resume": dict(resume_context),
        "lang": language,
        "language_code": language,
        "direction": "rtl" if language == "fa" else "ltr",
        "is_rtl": language == "fa",
        "alternate_language": alternate_language,
        "alternate_url": alternate_url,
        "canonical_url": canonical_url,
        "fa_url": request.build_absolute_uri(localized_paths["fa"]),
        "en_url": request.build_absolute_uri(localized_paths["en"]),
        "og_image_url": request.build_absolute_uri(
            static("portfolio/assets/smart-city-v3.png")
        ),
        "structured_data_json": json.dumps(
            structured_data,
            ensure_ascii=False,
        ).replace("<", "\\u003c"),
    }
    return render(request, "portfolio/home.html", context)


@require_safe
def healthz(_request):
    """Small, dependency-free readiness endpoint for the web process."""

    response = JsonResponse({"status": "ok"})
    response["Cache-Control"] = "no-store"
    response["X-Robots-Tag"] = "noindex, nofollow"
    return response
