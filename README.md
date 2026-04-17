# PeerToPeer Charity Platform

Fullstack веб-додаток для благодійної організації «Рівний-рівному».

## Технології
- **Backend:** Django Rest Framework, PostgreSQL, Simple JWT
- **Frontend:** React 18, Vite, Tailwind CSS, TanStack Query

## Локальний запуск (Development)

### Backend
1. `cd backend`
2. Створіть `.env` (приклад у `.env.example`).
3. Встановіть віртуальне середовище: `python -m venv venv` та `source venv/bin/activate`
4. Встановіть залежності: `pip install -r requirements.txt`
5. Виконайте міграції: `python manage.py migrate`
6. Запустіть бекенд-сервер: `python manage.py runserver`

### Frontend
1. `cd frontend`
2. Встановіть npm пакети: `npm install`
3. Запустіть Vite server: `npm run dev`

## Розгортання (Production)

Для розгортання в Production використовуйте Docker Compose:

```bash
docker-compose -f docker-compose.prod.yml build
docker-compose -f docker-compose.prod.yml up -d
```
