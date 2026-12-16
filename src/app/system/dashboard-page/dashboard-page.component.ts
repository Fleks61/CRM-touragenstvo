import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';

import {
  BookingsService,
  BookingStatus,
  ClientsService,
  groupBy,
  monthLabel,
  PaymentsService,
  RequestsService,
  RequestStatus,
  StatPair,
  sum,
  ToursService,
  TourRequest,
} from '../../shared';

interface Slice {
  label: string;
  value: number;
  color: string;
}

@Component({
  selector: 'tcrm-dashboard-page',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './dashboard-page.component.html',
})
export class DashboardPageComponent implements OnInit {
  loading = true;
  kpi = { bookings: 0, revenue: 0, newRequests: 0, occupancy: 0, clients: 0 };
  monthly: StatPair[] = [];
  maxMonth = 1;
  countries: StatPair[] = [];
  maxCountry = 1;
  slices: Slice[] = [];
  donut = '';
  recent: TourRequest[] = [];
  tourTitles = new Map<number, string>();

  private readonly statusColors: Record<string, string> = {
    [BookingStatus.Paid]: '#3a9d76',
    [BookingStatus.Confirmed]: '#4a90cf',
    [BookingStatus.New]: '#d99a3d',
    [BookingStatus.Cancelled]: '#a3b1c4',
  };
  private readonly statusNames: Record<string, string> = {
    [BookingStatus.Paid]: 'Оплачены',
    [BookingStatus.Confirmed]: 'Подтверждены',
    [BookingStatus.New]: 'Новые',
    [BookingStatus.Cancelled]: 'Отменены',
  };

  constructor(
    private bookingsService: BookingsService,
    private paymentsService: PaymentsService,
    private toursService: ToursService,
    private requestsService: RequestsService,
    private clientsService: ClientsService,
  ) {}

  ngOnInit(): void {
    forkJoin({
      bookings: this.bookingsService.getAll(),
      payments: this.paymentsService.getAll(),
      tours: this.toursService.getAll(),
      requests: this.requestsService.getAll({ _sort: 'createdAt', _order: 'desc' }),
      clients: this.clientsService.getAll(),
    }).subscribe({
      next: ({ bookings, payments, tours, requests, clients }) => {
        const active = bookings.filter((b) => b.status !== BookingStatus.Cancelled);
        const seats = sum(tours.map((t) => t.seats));
        const free = sum(tours.map((t) => t.seatsLeft));

        this.kpi = {
          bookings: active.length,
          revenue: sum(payments.map((p) => p.amount)),
          newRequests: requests.filter((r) => r.status === RequestStatus.New).length,
          occupancy: seats ? Math.round(((seats - free) / seats) * 100) : 0,
          clients: clients.length,
        };

        // Выручка по месяцам: группируем платежи по «ГГГГ-ММ» и берём последние 6 месяцев
        const byMonth = groupBy(payments, (p) => p.date.slice(0, 7));
        this.monthly = Object.keys(byMonth)
          .sort()
          .slice(-6)
          .map((month): StatPair => [monthLabel(month), sum(byMonth[month].map((p) => p.amount))]);
        this.maxMonth = Math.max(1, ...this.monthly.map(([, v]) => v));

        // Популярные направления: число путешественников по странам
        this.tourTitles = new Map(tours.map((t) => [t.id as number, t.title]));
        const countryOf = new Map(tours.map((t) => [t.id as number, t.country]));
        const byCountry = groupBy(active, (b) => countryOf.get(b.tourId) ?? 'Другое');
        this.countries = Object.entries(byCountry)
          .map(([country, list]): StatPair => [country, sum(list.map((b) => b.travelers.length))])
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5);
        this.maxCountry = Math.max(1, ...this.countries.map(([, v]) => v));

        // Статусы броней: круговая диаграмма на conic-gradient
        const byStatus = groupBy(bookings, (b) => b.status);
        this.slices = Object.keys(this.statusNames)
          .filter((s) => byStatus[s as BookingStatus]?.length)
          .map((s) => ({ label: this.statusNames[s], value: byStatus[s as BookingStatus].length, color: this.statusColors[s] }));
        const total = sum(this.slices.map((s) => s.value)) || 1;
        let acc = 0;
        this.donut = `conic-gradient(${this.slices
          .map((s) => {
            const from = (acc / total) * 100;
            acc += s.value;
            return `${s.color} ${from}% ${(acc / total) * 100}%`;
          })
          .join(', ')})`;

        this.recent = requests.slice(0, 5);
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }
}
