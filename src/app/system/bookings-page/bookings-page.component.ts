import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { forkJoin, of, switchMap } from 'rxjs';

import {
  AuthService,
  Booking,
  BookingsService,
  BookingStatus,
  calcTotal,
  Client,
  ClientsService,
  ConfirmService,
  MessageService,
  PaymentsService,
  sum,
  todayIso,
  Tour,
  ToursService,
} from '../../shared';

export type BookingRow = Booking & { clientName: string; tourTitle: string; paid: number; balance: number };

/** Бронирования: список с оплатами, создание брони с «живым» поиском клиента и динамическим списком туристов */
@Component({
  selector: 'tcrm-bookings-page',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './bookings-page.component.html',
})
export class BookingsPageComponent implements OnInit {
  bookings: BookingRow[] = [];
  clients: Client[] = [];
  tours: Tour[] = [];
  loading = true;

  readonly Status = BookingStatus;
  statuses = Object.values(BookingStatus);
  statusFilter = '';
  term = '';
  page = 1;
  pageSize = 8;
  searchKeys = ['clientName', 'tourTitle'];

  // форма новой брони
  showForm = false;
  saving = false;
  clientQuery = '';
  clientId: number | null = null;
  tourId: number | null = null;
  travelers: string[] = [];
  travelerInput = '';
  comment = '';

  constructor(
    private bookingsService: BookingsService,
    private clientsService: ClientsService,
    private toursService: ToursService,
    private paymentsService: PaymentsService,
    private auth: AuthService,
    private messages: MessageService,
    private confirm: ConfirmService,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    forkJoin({
      bookings: this.bookingsService.getAll(),
      clients: this.clientsService.getAll(),
      tours: this.toursService.getAll(),
      payments: this.paymentsService.getAll(),
    }).subscribe({
      next: ({ bookings, clients, tours, payments }) => {
        this.clients = clients;
        this.tours = tours;
        this.bookings = bookings.map((b) => {
          const paid = sum(payments.filter((p) => p.bookingId === b.id).map((p) => p.amount));
          return {
            ...b,
            clientName: clients.find((c) => c.id === b.clientId)?.fullName ?? 'Клиент удалён',
            tourTitle: tours.find((t) => t.id === b.tourId)?.title ?? 'Тур удалён',
            paid,
            balance: Math.max(0, b.total - paid),
          };
        });
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  byStatus(list: BookingRow[]): BookingRow[] {
    return this.statusFilter ? list.filter((b) => b.status === this.statusFilter) : list;
  }

  // ---- форма ----
  get availableTours(): Tour[] {
    return this.tours.filter((t) => t.seatsLeft > 0);
  }

  get selectedTour(): Tour | undefined {
    return this.tours.find((t) => t.id === this.tourId);
  }

  get total(): number {
    return this.selectedTour ? calcTotal(this.selectedTour.price, this.travelers.length) : 0;
  }

  get seatsError(): boolean {
    return !!this.selectedTour && this.travelers.length > this.selectedTour.seatsLeft;
  }

  get canSave(): boolean {
    return this.clientId !== null && !!this.selectedTour && this.travelers.length > 0 && !this.seatsError && !this.saving;
  }

  openForm(): void {
    this.clientQuery = '';
    this.clientId = null;
    this.tourId = null;
    this.travelers = [];
    this.travelerInput = '';
    this.comment = '';
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
  }

  onClientInput(): void {
    this.clientId = null;
  }

  pickClient(client: Client): void {
    this.clientId = client.id as number;
    this.clientQuery = client.fullName;
    if (!this.travelers.length) this.travelers = [client.fullName];
  }

  addTraveler(): void {
    const name = this.travelerInput.trim();
    if (name) this.travelers = [...this.travelers, name];
    this.travelerInput = '';
  }

  removeTraveler(index: number): void {
    this.travelers = this.travelers.filter((_, i) => i !== index);
  }

  save(): void {
    const tour = this.selectedTour;
    if (!this.canSave || !tour) return;
    this.saving = true;
    const booking: Omit<Booking, 'id'> = {
      clientId: this.clientId as number,
      tourId: tour.id as number,
      managerId: this.auth.user?.id ?? null,
      travelers: this.travelers,
      total: this.total,
      status: BookingStatus.New,
      createdAt: todayIso(),
      comment: this.comment.trim(),
    };
    this.bookingsService
      .create(booking)
      .pipe(switchMap(() => this.toursService.patch(tour.id as number, { seatsLeft: tour.seatsLeft - this.travelers.length })))
      .subscribe({
        next: () => {
          this.saving = false;
          this.showForm = false;
          this.messages.success('Бронирование создано.');
          this.load();
        },
        error: () => (this.saving = false),
      });
  }

  // ---- действия ----
  async cancel(booking: BookingRow): Promise<void> {
    if (!(await this.confirm.ask(`Отменить бронирование №${booking.id}? Места вернутся в тур.`))) return;
    this.bookingsService.changeStatus(booking, BookingStatus.Cancelled).subscribe(() => {
      this.messages.success('Бронирование отменено.');
      this.load();
    });
  }

  async remove(booking: BookingRow): Promise<void> {
    if (!(await this.confirm.ask(`Удалить бронирование №${booking.id} вместе с платежами?`))) return;
    this.paymentsService
      .getByBooking(booking.id as number)
      .pipe(
        switchMap((payments) => (payments.length ? forkJoin(payments.map((p) => this.paymentsService.remove(p.id as number))) : of([]))),
        // сначала возвращаем места в тур, затем удаляем бронь
        switchMap(() => (booking.status === BookingStatus.Cancelled ? of(null) : this.bookingsService.changeStatus(booking, BookingStatus.Cancelled))),
        switchMap(() => this.bookingsService.remove(booking.id as number)),
      )
      .subscribe(() => {
        this.messages.success('Бронирование удалено.');
        this.load();
      });
  }
}
