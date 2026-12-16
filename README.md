# Маршрут — CRM-система турагентства

Курсовой проект: Angular 22 + TypeScript, backend — json-server (REST API на порту 3000).

## Установка и запуск

Требуется Node.js 22.12+ или 24 (проверено на Angular CLI 22.3).

```bash
npm install          # установка зависимостей (в т.ч. json-server и concurrently)
npm run dev          # одновременно: ng serve (http://localhost:4200) и json-server (http://localhost:3000)
```

Отдельно: `npm start` (клиент), `npm run server` (сервер), `npm run seed` (пересоздать db.json с демо-данными), `npm run build` (сборка).
В WebStorm: File → Open → папка проекта, затем в окне npm запустить скрипт `dev`.
Если сервер не запущен, интерфейс покажет сообщение «Сервер недоступен».

## Демо-аккаунты

| Роль | Email | Пароль |
|---|---|---|
| Администратор | admin@travel.ru | admin123 |
| Менеджер | anna@travel.ru | manager123 |
| Клиент | ivan@mail.ru | client123 |

Новый клиент может зарегистрироваться на странице регистрации (создаётся карточка клиента и учётная запись).
Как в методичке, пароли хранятся в db.json открытым текстом и проверяются на клиенте — в реальной системе так делать нельзя.

## Роли

- **admin** — всё, включая удаление клиентов, туров, броней, заявок и платежей.
- **manager** — работа с заявками, клиентами, турами, бронированиями и платежами без удаления.
- **client** — личный кабинет: каталог туров, заявки, свои поездки, оплата остатка, профиль.

## Архитектура

```
db.json                       база json-server (users, clients, tours, requests, bookings, payments)
scripts/seed.mjs              генератор демо-данных
public/images/tours/          фотографии туров (сейчас заглушки tour-1..12.jpg — замените своими)
src/styles/                   SCSS-тема (tokens, base, layout, ui, pages)
src/app/
  app.module.ts, app-routing.module.ts      корневой модуль, ленивая загрузка модулей
  auth/        Layout 1: вход и регистрация (реактивные формы)
  system/      Layout 2: рабочее место сотрудника
               dashboard-page, requests-page, clients-page, tours-page, bookings-page, booking-detail-page
  cabinet/     Layout 3: личный кабинет клиента (catalog-page, my-bookings-page)
  shared/      общий модуль
               enums/, models/, utils/ (функции, декораторы, валидаторы)
               services/ (CRUD-сервисы, auth, message, confirm), guards/, interceptors/
               pipes/, directives/, components/ (sidebar, header, toast, pager, tour-card, profile…)
```

## Где реализованы лабораторные работы

| Лаб. | Тема | Где в проекте |
|---|---|---|
| №1 | Окружение: Node, Angular CLI, json-server, WebStorm | `package.json` (скрипты `server`, `dev`), этот README |
| №2 | Типы, функции, массивы | `shared/utils/functions.ts`: типизированные функции (`sum`, `average`, `calcTotal`), стрелочные функции, кортеж `StatPair`, тип функции `Predicate<T>`; используются на панели управления и в формах |
| №3 | Объекты, enum, Generics | `shared/enums/index.ts` (строковые и числовой `TourCategory`), `type`-алиасы, `groupBy<T,K>`, `sortByKey<T>`, `assertNever(): never`, обобщённый `BaseApiService<T>` (`services/base-api.service.ts`), union-типы с `null` |
| №4 | Классы, интерфейсы, декораторы | `models/base-entity.ts` (абстрактный класс и интерфейс `IEntity`), `models/user.model.ts` (наследование), `models/money.model.ts` (класс Money: рубли/копейки, скидка в %), интерфейсы в `models/entities.ts`; декораторы `@Log()` (методы `BaseApiService`) и `@Sealed` в `utils/decorators.ts` |
| №5 | Архитектура и шаблоны SPA | три layout (`auth`, `system`, `cabinet`), SCSS и префикс `tcrm`, json-server и скрипты `server`/`dev`; HTML-формы; динамические элементы при вводе — подсказки клиентов, чипы туристов и итоговая сумма в форме брони (`bookings-page`) |
| №6 | Роутинг и подключение шаблонов | `app-routing.module.ts`, `auth-routing.module.ts`, `system-routing.module.ts`, `cabinet-routing.module.ts` (children, redirect, `router-outlet`), guards в `shared/guards` |
| №6_1 | Формы и сервер | `auth/login`, `auth/registration`: реактивные формы, валидаторы, асинхронный `forbiddenEmails`, `UsersService`, `AuthService` + localStorage, сообщения (`Message`), `queryParams` после регистрации |
| №6_2 | Основная система, пайпы, директивы | `shared/components/sidebar` и `header` (`routerLinkActive`, `date` pipe), `DropdownDirective` (`HostBinding`, `HostListener`), собственные pipes (`priceRub`, `days`, `statusLabel`, `searchFilter`, `sortBy`) и директивы (`tcrmRole`, `tcrmSeats`) |
| №6_3 | Запросы к серверу | GET/POST/PUT/PATCH/DELETE во всех страницах `system` и `cabinet`; `errorInterceptor` показывает ошибку при недоступном сервере; формы системы — шаблонный подход (`ngModel`, `#ctrl="ngModel"`) |

## Что умеет система

- Панель управления: показатели, оплаты по месяцам, статусы броней, популярные направления, свежие заявки.
- Заявки: поиск, фильтр по статусу, смена статуса, создание, удаление.
- Клиенты: серверный поиск (`q`), сортировка по колонкам, постраничный вывод, карточка клиента (создание и изменение), удаление.
- Туры: фильтры по стране, типу и цене, поиск, сортировка, карточки с фото, CRUD.
- Бронирования: список с оплатами, создание, отмена (места возвращаются в тур), детальная страница с платежами.
- Личный кабинет: каталог с заявкой на тур, мои поездки, оплата остатка, отмена, профиль.

Примечание: в Angular 22 компоненты по умолчанию работают с `OnPush`; в этом проекте для всех компонентов указано `ChangeDetectionStrategy.Eager`, чтобы код был близок к стилю методички.
