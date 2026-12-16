// Генератор демо-данных для json-server (db.json). Запуск: npm run seed
import { writeFileSync } from 'node:fs';

const addDays = (iso, n) => {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

const users = [
  { id: 1, email: 'admin@travel.ru', password: 'admin123', name: 'Алексей Морозов', role: 'admin', phone: '+7 (831) 200-10-01' },
  { id: 2, email: 'anna@travel.ru', password: 'manager123', name: 'Анна Соколова', role: 'manager', phone: '+7 (831) 200-10-02' },
  { id: 3, email: 'pavel@travel.ru', password: 'manager123', name: 'Павел Ильин', role: 'manager', phone: '+7 (831) 200-10-03' },
  { id: 4, email: 'ivan@mail.ru', password: 'client123', name: 'Иван Петров', role: 'client', phone: '+7 (910) 111-22-33', clientId: 1 },
  { id: 5, email: 'olga@mail.ru', password: 'client123', name: 'Ольга Смирнова', role: 'client', phone: '+7 (920) 222-33-44', clientId: 2 },
];

const people = [
  ['Иван Петров', 'ivan@mail.ru', '1988-03-14'],
  ['Ольга Смирнова', 'olga@mail.ru', '1991-07-22'],
  ['Дмитрий Кузнецов', 'd.kuznetsov@yandex.ru', '1985-11-02'],
  ['Мария Фёдорова', 'm.fedorova@gmail.com', '1993-01-30'],
  ['Сергей Орлов', 'orlov.s@mail.ru', '1979-05-18'],
  ['Екатерина Белова', 'k.belova@yandex.ru', '1996-09-09'],
  ['Николай Волков', 'volkov.n@gmail.com', '1982-12-25'],
  ['Татьяна Громова', 't.gromova@mail.ru', '1975-04-07'],
  ['Андрей Лебедев', 'a.lebedev@yandex.ru', '1990-08-16'],
  ['Юлия Новикова', 'y.novikova@gmail.com', '1994-02-11'],
  ['Артём Захаров', 'zakharov.a@mail.ru', '1987-06-28'],
  ['Елена Киселёва', 'e.kiseleva@yandex.ru', '1983-10-05'],
  ['Максим Тихонов', 'm.tikhonov@gmail.com', '1998-03-21'],
  ['Алина Романова', 'a.romanova@mail.ru', '1992-12-12'],
];
const sources = ['Сайт', 'Рекомендация', 'Соцсети', 'Повторный клиент', 'Звонок'];
const clients = people.map(([fullName, email, birthDate], i) => ({
  id: i + 1,
  fullName,
  phone: i === 0 ? '+7 (910) 111-22-33' : i === 1 ? '+7 (920) 222-33-44' : `+7 (9${String(15 + i)}) ${200 + i * 13}-${10 + i}-${30 + i}`,
  email,
  birthDate,
  passport: `${22 + (i % 5)} ${10 + i} ${String(400000 + i * 7311)}`,
  source: sources[i % sources.length],
  managerId: i % 2 === 0 ? 2 : 3,
  notes: i % 4 === 0 ? 'Предпочитает отели 5★, вылет из Нижнего Новгорода' : '',
  createdAt: addDays('2026-05-01', i * 11),
}));

const tourSpecs = [
  ['Анталия: всё включено', 'Турция', 'Анталия', 5, 68000, 7, '2027-06-12', 0, 24, 'Первая линия, песчаный пляж, детский клуб и анимация. Перелёт из Нижнего Новгорода с пересадкой.'],
  ['Шарм-эль-Шейх: коралловые рифы', 'Египет', 'Шарм-эль-Шейх', 4, 54000, 8, '2027-02-20', 0, 30, 'Отель рядом с рифом, дайвинг-центр на территории, завтраки и ужины.'],
  ['Бали: Убуд и пляжи Букит', 'Индонезия', 'Бали', 5, 185000, 10, '2027-04-05', 0, 12, 'Виллы с бассейном, рисовые террасы Убуда, сёрф-школа и индивидуальные трансферы.'],
  ['Рим и Флоренция', 'Италия', 'Рим', 4, 112000, 7, '2027-05-14', 1, 16, 'Колизей, Ватикан, Уффици и обзорные прогулки на русском языке. Переезды на поезде.'],
  ['Париж: романтические выходные', 'Франция', 'Париж', 4, 76000, 4, '2027-03-12', 1, 14, 'Отель у Монмартра, круиз по Сене и билеты в Лувр без очереди.'],
  ['Дубай: города и пустыня', 'ОАЭ', 'Дубай', 5, 134000, 6, '2027-01-18', 0, 20, 'Бурдж-Халифа, сафари на джипах, отдых на Джумейре. Прямой перелёт.'],
  ['Мальдивы: атолл Ари', 'Мальдивы', 'Ари', 5, 310000, 9, '2027-03-02', 0, 8, 'Бунгало над водой, питание «всё включено», снорклинг с китовыми акулами.'],
  ['Красная Поляна: горные лыжи', 'Россия', 'Сочи', 4, 58000, 6, '2027-01-09', 2, 26, 'Ски-пасс на 5 дней, прокат экипировки и занятия с инструктором.'],
  ['Андорра: Гранд Вализ', 'Андорра', 'Пас-де-ла-Каса', 4, 98000, 7, '2027-02-06', 2, 18, 'Крупнейшая лыжная зона Пиренеев, отель у подъёмника, SPA.'],
  ['Круиз по Средиземному морю', 'Италия', 'Генуя', 5, 165000, 8, '2027-07-10', 3, 40, 'Лайнер MSC: Генуя, Барселона, Марсель, Неаполь. Каюта с балконом.'],
  ['Прага и Карловы Вары', 'Чехия', 'Прага', 4, 69000, 5, '2027-05-01', 1, 22, 'Староместская площадь, Карлов мост и три дня оздоровительных процедур.'],
  ['Тбилиси и Кахетия', 'Грузия', 'Тбилиси', 4, 47000, 5, '2027-04-22', 1, 20, 'Старый город, серные бани, поездка на винодельни Кахетии.'],
];
const tours = tourSpecs.map(([title, country, city, hotelStars, price, days, dateFrom, category, seats, description], i) => ({
  id: i + 1, title, country, city, hotelStars, price, days, dateFrom, dateTo: addDays(dateFrom, days),
  seats, seatsLeft: seats, category, description, image: `images/tours/tour-${i + 1}.jpg`,
}));

const companions = ['Светлана Андреева', 'Павел Андреев', 'Дарья Сомова', 'Игорь Зуев', 'Нина Крылова', 'Олег Мартынов', 'Вера Назарова'];
// [clientId, tourId, managerId, travelers, status, createdAt]
const bookingSpecs = [
  [1, 1, 2, 2, 'paid', '2026-07-04'], [2, 3, 3, 2, 'confirmed', '2026-08-19'], [3, 6, 2, 2, 'paid', '2026-09-02'],
  [4, 4, 3, 1, 'new', '2026-12-08'], [5, 2, 2, 4, 'confirmed', '2026-10-11'], [6, 5, 3, 2, 'paid', '2026-10-23'],
  [7, 8, 2, 3, 'cancelled', '2026-11-03'], [8, 10, 3, 2, 'confirmed', '2026-11-15'], [9, 9, 2, 2, 'paid', '2026-11-21'],
  [10, 12, 3, 2, 'new', '2026-12-10'], [1, 7, 2, 2, 'confirmed', '2026-12-01'], [11, 11, 3, 1, 'paid', '2026-09-27'],
  [2, 5, 2, 1, 'new', '2026-12-11'],
];
const bookings = [];
const payments = [];
const methods = ['card', 'transfer', 'cash'];
bookingSpecs.forEach(([clientId, tourId, managerId, count, status, createdAt], i) => {
  const tour = tours[tourId - 1];
  const travelers = [clients[clientId - 1].fullName, ...companions.slice(i % 3, (i % 3) + count - 1)];
  const total = tour.price * count;
  const booking = { id: i + 1, clientId, tourId, managerId, travelers, total, status, createdAt, comment: '' };
  bookings.push(booking);
  if (status !== 'cancelled') tour.seatsLeft -= count;
  const pay = (amount, k, offset) => payments.push({
    id: payments.length + 1, bookingId: booking.id, amount, method: methods[(i + k) % 3], date: addDays(createdAt, offset),
  });
  if (status === 'paid') {
    if (i % 2 === 0) { pay(Math.round(total / 2), 0, 1); pay(total - Math.round(total / 2), 1, 9); } else pay(total, 0, 2);
  } else if (status === 'confirmed') pay(Math.round(total * 0.3), 0, 1);
});

const requests = [
  [1, 'Иван Петров', '+7 (910) 111-22-33', 6, 'in_work', 2, 'Интересует Дубай на новогодние, 2 взрослых', '2026-12-05'],
  [2, 'Ольга Смирнова', '+7 (920) 222-33-44', 7, 'new', null, 'Нужен перелёт из Москвы', '2026-12-11'],
  [null, 'Роман Гаврилов', '+7 (903) 555-10-20', 1, 'new', null, 'Семья с ребёнком 6 лет', '2026-12-12'],
  [null, 'Светлана Дымова', '+7 (950) 330-44-55', 9, 'in_work', 3, 'Горные лыжи, вылет в феврале', '2026-12-09'],
  [3, 'Дмитрий Кузнецов', '+7 (915) 215-12-32', 10, 'done', 2, 'Бронь оформлена', '2026-11-28'],
  [null, 'Виктор Анисимов', '+7 (961) 777-00-11', 3, 'rejected', 3, 'Нет мест на нужные даты', '2026-11-20'],
  [5, 'Сергей Орлов', '+7 (919) 259-14-34', 2, 'done', 3, 'Бронь оформлена', '2026-10-05'],
  [null, 'Марина Чернова', '+7 (904) 400-90-09', 12, 'new', null, 'Хочу поехать вдвоём с мужем', '2026-12-13'],
  [8, 'Татьяна Громова', '+7 (922) 281-17-37', 4, 'in_work', 2, 'Уточняет программу экскурсий', '2026-12-07'],
  [null, 'Павел Рябов', '+7 (930) 123-45-67', 8, 'new', null, 'Корпоративный выезд, 8 человек', '2026-12-10'],
].map(([clientId, clientName, phone, tourId, status, managerId, comment, createdAt], i) => ({
  id: i + 1, clientId, clientName, phone, tourId, status, managerId, comment, createdAt,
}));

writeFileSync('db.json', JSON.stringify({ users, clients, tours, requests, bookings, payments }, null, 2));
console.log(`db.json: users ${users.length}, clients ${clients.length}, tours ${tours.length}, requests ${requests.length}, bookings ${bookings.length}, payments ${payments.length}`);
