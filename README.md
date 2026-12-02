# UTU Ranch

Django sayti, PostgreSQL 16 va mavjud universitet interfeysi. Frontend va API bitta manzilda ishlaydi. Yangiliklar, maqolalar, hamkorlar, yo‘nalishlar, kafedralar va xodimlarni Django boshqaruv panelidan tahrirlash mumkin.

## Birinchi ishga tushirish

Python 3.12, Docker va Docker Compose kerak. Loyiha papkasida bajaring.

```bash
python -m venv .venv
. .venv/bin/activate
pip install --no-cache-dir -r requirements.txt
(umask 077; set -C; python -c 'import secrets; print("DJANGO_SECRET_KEY="+secrets.token_hex(48)); print("POSTGRES_PASSWORD="+secrets.token_hex(32))' > .env)
set -a
. ./.env
set +a
docker compose up -d
docker compose exec db pg_isready -U ranch
python manage.py migrate
python manage.py loaddata university
python manage.py collectstatic --noinput
python manage.py createsuperuser
gunicorn --bind 127.0.0.1:3000 ranch.wsgi
```

Boshlang‘ich ma’lumotlarni bo‘sh bazaga bir marta yuklang. Keyingi ishga tushirishlarda mavjud .env va Docker disk jildidan foydalaning. Asosiy sahifa /, boshqaruv paneli /admin/, yangiliklar API manzili /backend/news/yangiliklar/. Qabul universitetning rasmiy portalida amalga oshiriladi. Media fayllari dist/media ichida saqlanadi.

## React frontend

React komponentlari va sahifalar `frontend/src` ichida. Sahifa yo‘llari `App.js` da, uslublarning yuklanish tartibi `styles.css` da. Frontend Django API’ga shu domenning `/backend/` manzili orqali murojaat qiladi.

Node.js 22 yoki 24 bilan loyiha papkasidan bajaring.

```bash
cd frontend
npm ci
npm run build
```

Build `dist/static/react` papkasiga yoziladi. Repoda tayyor build ham bor. Yangi builddan keyin ishlayotgan Gunicorn xizmatini qayta yuklang.
