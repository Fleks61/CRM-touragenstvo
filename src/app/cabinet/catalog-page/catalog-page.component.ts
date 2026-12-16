import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import {
  AuthService,
  MessageService,
  PHONE_PATTERN,
  RequestsService,
  RequestStatus,
  todayIso,
  Tour,
  TourCategory,
  ToursService,
} from '../../shared';

/** Каталог туров для клиента: поиск, фильтры, отправка заявки (POST) */
@Component({
  selector: 'tcrm-catalog-page',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './catalog-page.component.html',
})
export class CatalogPageComponent implements OnInit {
  tours: Tour[] = [];
  loading = true;
  term = '';
  category: TourCategory | '' = '';
  sortDir: 'asc' | 'desc' = 'asc';
  searchKeys = ['title', 'country', 'city'];
  categories = [TourCategory.Beach, TourCategory.Excursion, TourCategory.Ski, TourCategory.Cruise];

  selected: Tour | null = null;
  form = { phone: '', comment: '' };
  phonePattern = PHONE_PATTERN;
  saving = false;

  constructor(
    private toursService: ToursService,
    private requestsService: RequestsService,
    private auth: AuthService,
    private messages: MessageService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  get isGuest(): boolean {
    return !this.auth.isLoggedIn();
  }

  ngOnInit(): void {
    this.form.phone = this.auth.user?.phone ?? '';
    this.toursService.getAll().subscribe({
      next: (tours) => {
        this.tours = tours;
        this.loading = false;
        // Тур, выбранный гостем до регистрации, открывается сразу после входа
        const chosenId = Number(this.route.snapshot.queryParamMap.get('tour'));
        const chosen = tours.find((t) => Number(t.id) === chosenId);
        if (chosen && chosen.seatsLeft > 0 && !this.isGuest) this.openRequest(chosen);
      },
      error: () => (this.loading = false),
    });
  }

  byCategory(list: Tour[]): Tour[] {
    return this.category === '' ? list : list.filter((t) => t.category === this.category);
  }

  openRequest(tour: Tour): void {
    if (this.isGuest) {
      this.router.navigate(['/registration'], { queryParams: { tour: tour.id } });
      return;
    }
    this.selected = tour;
    this.form.comment = '';
  }

  closeRequest(): void {
    this.selected = null;
  }

  send(): void {
    const user = this.auth.user;
    if (!user || !this.selected) return;
    this.saving = true;
    this.requestsService
      .create({
        clientId: user.clientId ?? null,
        clientName: user.name,
        phone: this.form.phone,
        tourId: this.selected.id as number,
        status: RequestStatus.New,
        managerId: null,
        comment: this.form.comment.trim(),
        createdAt: todayIso(),
      })
      .subscribe({
        next: () => {
          this.saving = false;
          this.selected = null;
          this.messages.success('Заявка отправлена. Менеджер свяжется с вами в ближайшее время.');
        },
        error: () => (this.saving = false),
      });
  }
}
