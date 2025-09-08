from django.contrib import admin
from django.urls import path, include
from rest_framework import routers
from funds import views

router = routers.DefaultRouter()
router.register(r'funds', views.FundViewSet, basename='funds')
urlpatterns = [
    path('admin/', admin.site.urls),
    path("api/", include(router.urls)),
]
