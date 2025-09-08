import re

def cnpj_validator(cnpj: str) -> bool:
    """
    Valida um CNPJ (Cadastro Nacional da Pessoa Jurídica).
    Retorna True se válido, False caso contrário.
    """
    cnpj = re.sub(r'\D', '', cnpj)
    
    if len(cnpj) != 14 or cnpj == cnpj[0] * 14:
        return False

    def calc_digit(cnpj, digit):
        if digit == 1:
            weights = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
            num = cnpj[:12]
        else:
            weights = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
            num = cnpj[:13]
        total = sum(int(n) * w for n, w in zip(num, weights))
        remainder = total % 11
        return '0' if remainder < 2 else str(11 - remainder)

    digit1 = calc_digit(cnpj, 1)
    digit2 = calc_digit(cnpj, 2)

    return cnpj[-2:] == digit1 + digit2