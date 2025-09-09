from rest_framework import serializers
from .models import Fund
from commons.utils import cnpj_validator

class FundSerializer(serializers.ModelSerializer):
    reports = serializers.JSONField(required=False)
    class Meta:
        model = Fund
        fields = "__all__"

    def validate_fund_cnpj(self, value):
        if not value:
            raise serializers.ValidationError("É necessário informar o CNPJ do fundo.")
        if not cnpj_validator(value):
            raise serializers.ValidationError("CNPJ inválido.")
        if Fund.objects.filter(fund_cnpj=value).exclude(pk=self.instance.pk if self.instance else None).exists():
            raise serializers.ValidationError("CNPJ já cadastrado.")
        return value