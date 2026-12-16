import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

import {
  addDaysIso,
  BookingsService,
  ConfirmService,
  MessageService,
  Tour,
  TourCategory,
  ToursService,
} from '../../shared';

interface SortOption {
  label: string;
  key: keyof Tour;
  dir: 'asc' | 'desc';
}

/** Туры: каталог с фильтрами, поиском, сортировкой и CRUD (шаблонные формы) */
@Component({
  selector: 'tcrm-tours-page',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './tours-page.component.html',
})
export class ToursPageComponent implements OnInit {
  tours: Tour[] = [];
  loading = true;

  term = '';
  country = '';
  category: TourCategory | '' = '';
  maxPrice: number | null = null;
  searchKeys = ['title', 'country', 'city'];
  categories = [TourCategory.Beach, TourCategory.Excursion, TourCategory.Ski, TourCategory.Cruise];
  sortOptions: SortOption[] = [
    { label: 'Ближайшие даты', key: 'dateFrom', dir: 'asc' },
    { label: 'Сначала дешёвые', key: 'price', dir: 'asc' },
    { label: 'Сначала дорогие', key: 'price', dir: 'desc' },
    { label: 'По названию', key: 'title', dir: 'asc' },
  ];
  sort = this.sortOptions[0];

  showForm = false;
  saving = false;
  editing: Tour | null = null;
  form: Omit<Tour, 'id'> = this.blank();

  constructor(
    private toursService: ToursService,
    private bookingsService: BookingsService,
    private messages: MessageService,
    private confirm: ConfirmService,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  get countries(): string[] {
    return [...new Set(this.tours.map((t) => t.country))].sort((a, b) => a.localeCompare(b, 'ru'));
  }

  load(): void {
    this.toursService.getAll().subscribe({
      next: (tours) => {
        this.tours = tours;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  filtered(list: Tour[]): Tour[] {
    return list.filter(
      (t) =>
        (!this.country || t.country === this.country) &&
        (this.category === '' || t.category === this.category) &&
        (!this.maxPrice || t.price <= this.maxPrice),
    );
  }

  resetFilters(): void {
    this.term = '';
    this.country = '';
    this.category = '';
    this.maxPrice = null;
  }

  openForm(tour?: Tour): void {
    this.editing = tour ?? null;
    this.form = tour ? { ...tour } : this.blank();
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
  }

  save(): void {
    this.saving = true;
    const data: Omit<Tour, 'id'> = { ...this.form, dateTo: addDaysIso(this.form.dateFrom, this.form.days) };

    let request$;
    if (this.editing) {
      // При изменении общего числа мест пересчитываем свободные
      const seatsLeft = Math.min(data.seats, Math.max(0, this.editing.seatsLeft + (data.seats - this.editing.seats)));
      request$ = this.toursService.update(this.editing.id as number, { ...data, seatsLeft, id: this.editing.id });
    } else {
      request$ = this.toursService.create({ ...data, seatsLeft: data.seats });
    }
    request$.subscribe({
      next: () => {
        this.saving = false;
        this.showForm = false;
        this.messages.success(this.editing ? 'Тур обновлён.' : 'Тур добавлен.');
        this.load();
      },
      error: () => (this.saving = false),
    });
  }

  async remove(tour: Tour): Promise<void> {
    this.bookingsService.getAll({ tourId: tour.id }).subscribe(async (bookings) => {
      if (bookings.length) {
        this.messages.show(`Нельзя удалить тур: по нему есть бронирования (${bookings.length}).`, 'warning');
        return;
      }
      if (!(await this.confirm.ask(`Удалить тур «${tour.title}»?`))) return;
      this.toursService.remove(tour.id as number).subscribe(() => {
        this.messages.success('Тур удалён.');
        this.load();
      });
    });
  }

  private blank(): Omit<Tour, 'id'> {
    return {
      title: '',
      country: '',
      city: '',
      hotelStars: 4,
      price: 50000,
      days: 7,
      dateFrom: '',
      dateTo: '',
      seats: 20,
      seatsLeft: 20,
      category: TourCategory.Beach,
      description: '',
      image: 'images/tours/tour-new.jpg',
    };
  }
}
