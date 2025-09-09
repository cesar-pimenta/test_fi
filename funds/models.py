from django.db import models
from django.core.exceptions import ValidationError
from commons.models import BaseModel
from commons.utils import cnpj_validator


def cnpj_field_validator(value):
    if not cnpj_validator(value):
        raise ValidationError("CNPJ inválido.")

class Fund(BaseModel):
    fund_id = models.AutoField(primary_key=True)
    fund_cnpj = models.CharField(max_length=20, unique=True, validators=[cnpj_field_validator])  # Increased max_length to 20
    fund_class = models.CharField(max_length=100, blank=True, null=True)
    fund_strategy = models.CharField(max_length=100, blank=True, null=True)  # Changed to CharField with max_length
    fund_notes = models.TextField(blank=True, null=True)
    reports = models.JSONField(default=list, blank=True, null=True)
    quantum_master_code = models.CharField(max_length=50, blank=True, null=True)
    master_fund_cnpj = models.CharField(max_length=18, blank=True, null=True, validators=[cnpj_field_validator])
    deleted = models.BooleanField(default=False)  # <-- Adicionado

    def __str__(self):
        return f"{self.fund_cnpj} - {self.fund_class}"