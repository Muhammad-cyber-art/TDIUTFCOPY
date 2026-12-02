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

## Saytni tahrirlash

1. `/admin/editor/` manziliga admin login va paroli bilan kiring. Kontent muharririga Django foydalanuvchi sozlamalarida **Staff status** va **content | Sahifa elementi | Can change Sahifa elementi** ruxsatini bering.
2. Muharrirda sahifa va tilni tanlang. Matn, rasm yoki menyu bandini bosing. Yopiq menyuni ochish uchun **Sahifa bo‘ylab yurish** tugmasini bosing, menyuni oching va **Element tanlash** rejimiga qayting.
3. Butun bo‘limni tanlash uchun **Tashqi elementni tanlash** tugmasidan foydalaning. Bo‘lim ichida sarlavha, matn, havola va rasm qo‘shish, elementlarni tartiblash yoki yashirish mumkin. Bosish qiyin bo‘lgan elementlar ro‘yxatdan tanlanadi.
4. **Saqlash** tanlangan til uchun o‘zgarishni e’lon qiladi. Umumiy navigatsiya va futer tahrirlari shu tildagi barcha sahifalarda ishlaydi. **Asliga qaytarish** tanlangan element uchun boshlang‘ich ko‘rinishni tiklaydi.
5. **Admin panel → Tahrirlar tarixi** orqali muallifni, vaqtni va saqlangan qiymatlarni ko‘ring. Yangilik, xodim va yo‘nalish yozuvlarini tegishli Django bo‘limlaridan boshqaring.

Rasm fayllari PostgreSQL’da WebP ko‘rinishida saqlanadi. GIF faylidan birinchi kadr olinadi. Qabul portali, xarita yoki video kabi tashqi xizmatlarning ichki kontenti o‘sha xizmatda boshqariladi. Mavjud o‘rnatmani yangilaganda yangi Python bog‘liqliklarini o‘rnating, `python manage.py migrate` buyrug‘ini bajaring va Gunicorn’ni qayta yuklang.
