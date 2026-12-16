import { IEntity } from './base-entity';
import { BookingStatus, PaymentMethod, RequestStatus, TourCategory } from '../enums';

export interface Client extends IEntity {
  fullName: string;
  phone: string;
  email: string;
  birthDate: string;
  passport: string;
  source: string;
  managerId: number | null;
  notes: string;
  createdAt: string;
}

export interface Tour extends IEntity {
  title: string;
  country: string;
  city: string;
  hotelStars: number;
  price: number;
  days: number;
  dateFrom: string;
  dateTo: string;
  seats: number;
  seatsLeft: number;
  category: TourCategory;
  description: string;
  image: string;
}

export interface TourRequest extends IEntity {
  clientId: number | null;
  clientName: string;
  phone: string;
  tourId: number | null;
  status: RequestStatus;
  managerId: number | null;
  comment: string;
  createdAt: string;
}

export interface Booking extends IEntity {
  clientId: number;
  tourId: number;
  managerId: number | null;
  travelers: string[];
  total: number;
  status: BookingStatus;
  createdAt: string;
  comment?: string;
}

export interface Payment extends IEntity {
  bookingId: number;
  amount: number;
  method: PaymentMethod;
  date: string;
}
