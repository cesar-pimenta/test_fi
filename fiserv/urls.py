from django.contrib import admin
from django.urls import path, include
from rest_framework import routers
from funds import views
from django.conf import settings
from django.conf.urls.static import static

router = routers.DefaultRouter()
router.register(r'funds', views.FundViewSet, basename='funds')
urlpatterns = [
    path('admin/', admin.site.urls),
    path("api/", include(router.urls)),
] + static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
