import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin, map, switchMap } from 'rxjs';

import {
  Booking,
  BookingsService,
  BookingStatus,
  Client,
  ClientsService,
  ConfirmService,
  MessageService,
  Payment,
  PaymentMethod,
  PaymentsService,
  sum,
  todayIso,
  Tour,
  ToursService,
} from '../../shared';

/** Детальная страница брони: сведения, платежи (POST / DELETE), смена статуса (PATCH) */
@Component({
  selector: 'tcrm-booking-detail-page',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './booking-detail-page.component.html',
})
export class BookingDetailPageComponent implements OnInit {
  booking: Booking | null = null;
  client: Client | null = null;
  tour: Tour | null = null;
  payments: Payment[] = [];
  loading = true;
  notFound = false;

  statuses = Object.values(BookingStatus);
  methods = Object.values(PaymentMethod);
  pay = { amount: null as number | null, method: PaymentMethod.Card, date: todayIso() };
  saving = false;

  constructor(
    private route: ActivatedRoute,
    private bookingsService: BookingsService,
    private clientsService: ClientsService,
    private toursService: ToursService,
    private paymentsService: PaymentsService,
    private messages: MessageService,
    private confirm: ConfirmService,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => this.load(Number(params.get('id'))));
  }

  get paid(): number {
    return sum(this.payments.map((p) => p.amount));
  }

  get balance(): number {
    return this.booking ? Math.max(0, this.booking.total - this.paid) : 0;
  }

  get progress(): number {
    return this.booking?.total ? Math.min(100, Math.round((this.paid / this.booking.total) * 100)) : 0;
  }

  get canPay(): boolean {
    return !!this.booking && this.booking.status !== BookingStatus.Cancelled && this.balance > 0;
  }

  load(id: number): void {
    forkJoin({ booking: this.bookingsService.getById(id), payments: this.paymentsService.getByBooking(id) })
      .pipe(
        switchMap(({ booking, payments }) =>
          forkJoin({ client: this.clientsService.getById(booking.clientId), tour: this.toursService.getById(booking.tourId) }).pipe(
            map((rest) => ({ booking, payments, ...rest })),
          ),
        ),
      )
      .subscribe({
        next: ({ booking, payments, client, tour }) => {
          this.booking = booking;
          this.payments = payments;
          this.client = client;
          this.tour = tour;
          this.pay.amount = Math.max(0, booking.total - sum(payments.map((p) => p.amount))) || null;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.notFound = true;
        },
      });
  }

  setStatus(status: BookingStatus): void {
    if (!this.booking) return;
    this.bookingsService.changeStatus(this.booking, status).subscribe(() => {
      this.messages.success('Статус брони обновлён.');
      this.load(this.booking?.id as number);
    });
  }

  addPayment(): void {
    if (!this.booking || !this.pay.amount) return;
    const booking = this.booking;
    this.saving = true;
    this.paymentsService
      .create({ bookingId: booking.id as number, amount: this.pay.amount, method: this.pay.method, date: this.pay.date })
      .pipe(
        switchMap(() => this.paymentsService.getByBooking(booking.id as number)),
        switchMap((list) => this.bookingsService.syncPaymentStatus(booking, sum(list.map((p) => p.amount)))),
      )
      .subscribe({
        next: () => {
          this.saving = false;
          this.messages.success('Платёж добавлен.');
          this.load(booking.id as number);
        },
        error: () => (this.saving = false),
      });
  }

  async removePayment(payment: Payment): Promise<void> {
    if (!this.booking) return;
    if (!(await this.confirm.ask('Удалить платёж?'))) return;
    const booking = this.booking;
    this.paymentsService
      .remove(payment.id as number)
      .pipe(
        switchMap(() => this.paymentsService.getByBooking(booking.id as number)),
        switchMap((list) => this.bookingsService.syncPaymentStatus(booking, sum(list.map((p) => p.amount)))),
      )
      .subscribe(() => {
        this.messages.success('Платёж удалён.');
        this.load(booking.id as number);
      });
  }
}
