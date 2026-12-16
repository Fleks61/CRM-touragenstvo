// Лаб. №3: специальные типы — enum (строковые и числовой)
export enum Role {
  Admin = 'admin',
  Manager = 'manager',
  Client = 'client',
}

export enum BookingStatus {
  New = 'new',
  Confirmed = 'confirmed',
  Paid = 'paid',
  Cancelled = 'cancelled',
}

export enum RequestStatus {
  New = 'new',
  InWork = 'in_work',
  Done = 'done',
  Rejected = 'rejected',
}

export enum PaymentMethod {
  Card = 'card',
  Cash = 'cash',
  Transfer = 'transfer',
}

// Числовой enum: значения 0, 1, 2, 3 хранятся в db.json
export enum TourCategory {
  Beach,
  Excursion,
  Ski,
  Cruise,
}

export const TOUR_CATEGORY_LABELS: Record<TourCategory, string> = {
  [TourCategory.Beach]: 'Пляжный отдых',
  [TourCategory.Excursion]: 'Экскурсионный',
  [TourCategory.Ski]: 'Горные лыжи',
  [TourCategory.Cruise]: 'Круиз',
};
