import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { forkJoin, switchMap } from 'rxjs';

import {
  AuthService,
  Booking,
  BookingsService,
  BookingStatus,
  ConfirmService,
  MessageService,
  Payment,
  PaymentMethod,
  PaymentsService,
  RequestsService,
  sum,
  todayIso,
  Tour,
  TourRequest,
  ToursService,
} from '../../shared';

interface TripView {
  booking: Booking;
  tour?: Tour;
  paid: number;
  balance: number;
  progress: number;
}

/** Мои поездки и заявки клиента: оплата остатка (POST) и отмена брони (PATCH) */
@Component({
  selector: 'tcrm-my-bookings-page',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './my-bookings-page.component.html',
})
export class MyBookingsPageComponent implements OnInit {
  readonly Status = BookingStatus;
  tab: 'trips' | 'requests' = 'trips';
  trips: TripView[] = [];
  requests: TourRequest[] = [];
  tourTitles = new Map<number, string>();
  loading = true;
  noProfile = false;

  constructor(
    private auth: AuthService,
    private bookingsService: BookingsService,
    private paymentsService: PaymentsService,
    private toursService: ToursService,
    private requestsService: RequestsService,
    private messages: MessageService,
    private confirm: ConfirmService,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    const clientId = this.auth.user?.clientId;
    if (!clientId) {
      this.noProfile = true;
      this.loading = false;
      return;
    }
    forkJoin({
      bookings: this.bookingsService.getByClient(clientId),
      tours: this.toursService.getAll(),
      requests: this.requestsService.getByClient(clientId),
      payments: this.paymentsService.getAll(),
    }).subscribe({
      next: ({ bookings, tours, requests, payments }) => {
        this.tourTitles = new Map(tours.map((t) => [t.id as number, t.title]));
        this.requests = requests;
        this.trips = bookings.map((booking) => this.toView(booking, tours, payments));
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  private toView(booking: Booking, tours: Tour[], payments: Payment[]): TripView {
    const paid = sum(payments.filter((p) => p.bookingId === booking.id).map((p) => p.amount));
    return {
      booking,
      tour: tours.find((t) => t.id === booking.tourId),
      paid,
      balance: Math.max(0, booking.total - paid),
      progress: booking.total ? Math.min(100, Math.round((paid / booking.total) * 100)) : 0,
    };
  }

  /** Оплата остатка картой (имитация): создаёт платёж и обновляет статус брони */
  async payBalance(trip: TripView): Promise<void> {
    if (!(await this.confirm.ask(`Оплатить ${trip.balance.toLocaleString('ru-RU')} ₽ банковской картой?`))) return;
    const booking = trip.booking;
    this.paymentsService
      .create({ bookingId: booking.id as number, amount: trip.balance, method: PaymentMethod.Card, date: todayIso() })
      .pipe(switchMap(() => this.bookingsService.syncPaymentStatus(booking, trip.paid + trip.balance)))
      .subscribe(() => {
        this.messages.success('Оплата прошла успешно. Спасибо!');
        this.load();
      });
  }

  async cancel(trip: TripView): Promise<void> {
    if (!(await this.confirm.ask('Отменить поездку? Внесённые платежи вернёт менеджер.'))) return;
    this.bookingsService.changeStatus(trip.booking, BookingStatus.Cancelled).subscribe(() => {
      this.messages.success('Поездка отменена.');
      this.load();
    });
  }
}
