"""URLs for the public portfolio experience."""

from django.urls import path

from . import views


app_name = "portfolio"

urlpatterns = [
    path("", views.home, name="home"),
]
