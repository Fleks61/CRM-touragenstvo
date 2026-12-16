import { ChangeDetectionStrategy, Component, OnDestroy, OnInit } from '@angular/core';
import { debounceTime, distinctUntilChanged, forkJoin, Subject, Subscription, switchMap } from 'rxjs';

import {
  AuthService,
  BookingsService,
  Client,
  ClientsService,
  ConfirmService,
  MessageService,
  PHONE_PATTERN,
  todayIso,
  UsersService,
  User,
} from '../../shared';

type SortKey = 'fullName' | 'createdAt' | 'source';

/** Клиенты: серверный поиск (q), сортировка, CRUD, валидация шаблонным подходом */
@Component({
  selector: 'tcrm-clients-page',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './clients-page.component.html',
})
export class ClientsPageComponent implements OnInit, OnDestroy {
  clients: Client[] = [];
  staff: User[] = [];
  staffNames = new Map<number, string>();
  bookingCounts = new Map<number, number>();

  term = '';
  sortKey: SortKey = 'fullName';
  sortDir: 'asc' | 'desc' = 'asc';
  page = 1;
  pageSize = 8;
  loading = true;

  sources = ['Сайт', 'Рекомендация', 'Соцсети', 'Повторный клиент', 'Звонок'];
  showForm = false;
  saving = false;
  editingId: number | null = null;
  form!: Omit<Client, 'id'>;
  phonePattern = PHONE_PATTERN;

  private search$ = new Subject<void>();
  private sub?: Subscription;

  constructor(
    private clientsService: ClientsService,
    private bookingsService: BookingsService,
    private usersService: UsersService,
    private auth: AuthService,
    private messages: MessageService,
    private confirm: ConfirmService,
  ) {}

  ngOnInit(): void {
    this.form = this.blank();
    forkJoin({ bookings: this.bookingsService.getAll(), staff: this.usersService.getStaff() }).subscribe(({ bookings, staff }) => {
      this.staff = staff;
      this.staffNames = new Map(staff.map((u) => [u.id as number, u.name]));
      bookings.forEach((b) => this.bookingCounts.set(b.clientId, (this.bookingCounts.get(b.clientId) ?? 0) + 1));
    });

    // Поиск уходит на сервер (параметр q json-server) с задержкой 300 мс
    this.sub = this.search$
      .pipe(
        debounceTime(300),
        switchMap(() => this.clientsService.getAll({ q: this.term.trim(), _sort: this.sortKey, _order: this.sortDir })),
      )
      .subscribe({
        next: (clients) => {
          this.clients = clients;
          this.loading = false;
        },
        error: () => (this.loading = false),
      });
    this.reload();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  reload(): void {
    this.page = 1;
    this.search$.next();
  }

  sortBy(key: SortKey): void {
    this.sortDir = this.sortKey === key && this.sortDir === 'asc' ? 'desc' : 'asc';
    this.sortKey = key;
    this.reload();
  }

  arrow(key: SortKey): string {
    return this.sortKey === key ? (this.sortDir === 'asc' ? '▲' : '▼') : '';
  }

  openForm(client?: Client): void {
    this.editingId = client?.id ?? null;
    this.form = client ? { ...client } : this.blank();
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
  }

  save(): void {
    this.saving = true;
    const request$ = this.editingId
      ? this.clientsService.update(this.editingId, { ...this.form, id: this.editingId })
      : this.clientsService.create(this.form);
    request$.subscribe({
      next: () => {
        this.saving = false;
        this.showForm = false;
        this.messages.success(this.editingId ? 'Карточка клиента обновлена.' : 'Клиент добавлен.');
        this.reload();
      },
      error: () => (this.saving = false),
    });
  }

  async remove(client: Client): Promise<void> {
    if (!(await this.confirm.ask(`Удалить клиента ${client.fullName}?`))) return;
    this.clientsService.remove(client.id as number).subscribe(() => {
      this.messages.success('Клиент удалён.');
      this.reload();
    });
  }

  private blank(): Omit<Client, 'id'> {
    return {
      fullName: '',
      phone: '',
      email: '',
      birthDate: '',
      passport: '',
      source: 'Сайт',
      managerId: this.auth.user?.id ?? null,
      notes: '',
      createdAt: todayIso(),
    };
  }
}
