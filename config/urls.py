"""Top-level URL routing for the portfolio."""

from django.conf.urls.i18n import i18n_patterns
from django.contrib import admin
from django.urls import include, path
from django.views.generic import RedirectView

from portfolio.views import healthz


# Infrastructure routes are deliberately not language-prefixed.
urlpatterns = [
    path(
        "",
        RedirectView.as_view(url="/fa/", permanent=False),
        name="root",
    ),
    path("healthz/", healthz, name="healthz"),
]

# User-facing routes always carry an explicit /fa/ or /en/ prefix, including
# the default language, so links remain deterministic and shareable.
urlpatterns += i18n_patterns(
    path("admin/", admin.site.urls),
    path("", include("portfolio.urls")),
    prefix_default_language=True,
)
