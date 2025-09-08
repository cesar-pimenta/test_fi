from django.contrib import admin
from .models import Fund

@admin.register(Fund)
class FundAdmin(admin.ModelAdmin):
    list_display = ("fund_id", "fund_cnpj", "fund_class")
    search_fields = ("fund_cnpj", "fund_class")