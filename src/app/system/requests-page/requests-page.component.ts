import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';

import {
  AuthService,
  ConfirmService,
  MessageService,
  PHONE_PATTERN,
  RequestsService,
  RequestStatus,
  todayIso,
  Tour,
  TourRequest,
  ToursService,
  UsersService,
} from '../../shared';

interface RequestForm {
  clientName: string;
  phone: string;
  tourId: number | null;
  comment: string;
}

/** Заявки: список, поиск, фильтр по статусу, смена статуса (PATCH), создание (POST), удаление (DELETE) */
@Component({
  selector: 'tcrm-requests-page',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './requests-page.component.html',
})
export class RequestsPageComponent implements OnInit {
  requests: TourRequest[] = [];
  tours: Tour[] = [];
  tourTitles = new Map<number, string>();
  staffNames = new Map<number, string>();

  statuses = Object.values(RequestStatus);
  statusFilter = '';
  term = '';
  page = 1;
  pageSize = 8;
  loading = true;

  showForm = false;
  saving = false;
  form: RequestForm = this.blank();
  phonePattern = PHONE_PATTERN;
  searchKeys = ['clientName', 'phone', 'comment'];

  constructor(
    private requestsService: RequestsService,
    private toursService: ToursService,
    private usersService: UsersService,
    private auth: AuthService,
    private messages: MessageService,
    private confirm: ConfirmService,
  ) {}

  ngOnInit(): void {
    forkJoin({
      requests: this.requestsService.getAll(),
      tours: this.toursService.getAll(),
      staff: this.usersService.getStaff(),
    }).subscribe({
      next: ({ requests, tours, staff }) => {
        this.requests = requests;
        this.tours = tours;
        this.tourTitles = new Map(tours.map((t) => [t.id as number, t.title]));
        this.staffNames = new Map(staff.map((u) => [u.id as number, u.name]));
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  byStatus(list: TourRequest[]): TourRequest[] {
    return this.statusFilter ? list.filter((r) => r.status === this.statusFilter) : list;
  }

  openForm(): void {
    this.form = this.blank();
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
  }

  create(): void {
    this.saving = true;
    const request: Omit<TourRequest, 'id'> = {
      clientId: null,
      clientName: this.form.clientName.trim(),
      phone: this.form.phone,
      tourId: this.form.tourId,
      status: RequestStatus.New,
      managerId: null,
      comment: this.form.comment.trim(),
      createdAt: todayIso(),
    };
    this.requestsService.create(request).subscribe({
      next: (created) => {
        this.requests = [...this.requests, created];
        this.saving = false;
        this.showForm = false;
        this.messages.success('Заявка создана.');
      },
      error: () => (this.saving = false),
    });
  }

  setStatus(request: TourRequest, status: RequestStatus): void {
    const changes: Partial<TourRequest> = { status };
    // Заявка «в работе» закрепляется за сотрудником, который её взял
    if (status === RequestStatus.InWork && request.managerId === null) {
      changes.managerId = this.auth.user?.id ?? null;
    }
    this.requestsService.patch(request.id as number, changes).subscribe((updated) => {
      this.requests = this.requests.map((r) => (r.id === updated.id ? updated : r));
      this.messages.success('Статус заявки обновлён.');
    });
  }

  async remove(request: TourRequest): Promise<void> {
    if (!(await this.confirm.ask(`Удалить заявку от ${request.clientName}?`))) return;
    this.requestsService.remove(request.id as number).subscribe(() => {
      this.requests = this.requests.filter((r) => r.id !== request.id);
      this.messages.success('Заявка удалена.');
    });
  }

  private blank(): RequestForm {
    return { clientName: '', phone: '', tourId: null, comment: '' };
  }
}
