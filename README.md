# FILM!

## Демо

Приложение доступно по адресу: [https://abadzhev.nomorepartiessite.ru](https://abadzhev.nomorepartiessite.ru)

## Установка с Docker

1. Скопируйте `.env.example` в `.env` и заполните пароли.
2.1 На тесте выполните `docker compose -f docker-compose.yml up -d --build`.
2.2 На проде выполните `docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build`.
3. Приложение: http://localhost
4. pgAdmin: http://localhost:8080

## Установка без Docker

### Postgres

Установите Postgres скачав дистрибутив с официального сайта или с помощью пакетного менеджера вашей ОС.

Создайте базу данных `films` и выполните по порядку файлы `backend/test/init.sql`, `backend/test/films.sql`, `backend/test/shedules.sql`.

Для существующего volume pgdata init-скрипты заново не выполнятся (данные уже есть). Проверять новую схему лучше на отдельном проекте/volume, не удаляя текущий pgdata.

### Бэкенд

Перейдите в папку с исходным кодом бэкенда

`cd backend`

Установите зависимости (точно такие же, как в package-lock.json) помощью команд

`npm ci` или `yarn install --frozen-lockfile`

Создайте `.env` файл из примера `.env.example`, в нём укажите:

* `DATABASE_DRIVER` - тип драйвера СУБД - в нашем случае это `postgres` 
* `DATABASE_URL` - адрес СУБД postgres, например `postgres://127.0.0.1:5432/films` 
* `PORT` - порт, `3000`
* `DATABASE_NAME` - имя базы данных
* `DATABASE_USERNAME` - имя пользоваля базы
* `DATABASE_PASSWORD` - пароль для подключения к базе

postgres должен быть установлен и запущен.

Запустите бэкенд:

`npm run start:dev`

Для проверки отправьте тестовый запрос с помощью Postman или `curl`.




