#!/usr/bin/env bash
set -e

if [ -f ".env" ]; then
  export $(grep -v '^#' .env | xargs)
fi

echo "Aguardando Postgres em $POSTGRES_HOST:$POSTGRES_PORT ..."
until nc -z $POSTGRES_HOST $POSTGRES_PORT; do
  sleep 1
done
echo "Postgres disponível."

python manage.py collectstatic --noinput || true
python manage.py migrate --noinput

python - <<'PYCODE'
import os
from django.contrib.auth import get_user_model
import django
os.environ.setdefault("DJANGO_SETTINGS_MODULE","fiserv.settings")
django.setup()
User = get_user_model()
u = os.getenv("DJANGO_SUPERUSER_USERNAME","admin")
e = os.getenv("DJANGO_SUPERUSER_EMAIL","admin@example.com")
p = os.getenv("DJANGO_SUPERUSER_PASSWORD","admin123")
if not User.objects.filter(username=u).exists():
    User.objects.create_superuser(u, e, p)
    print("Superusuário criado:", u)
else:
    print("Superusuário já existe:", u)
PYCODE

exec "$@"
