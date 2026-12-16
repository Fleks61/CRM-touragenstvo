import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

import { PHONE_PATTERN } from '../utils';
import { SessionUser } from '../models';
import { AuthService } from '../services/auth.service';
import { MessageService } from '../services/message.service';
import { UsersService } from '../services/users.service';

/** Профиль пользователя (общий для сотрудников и клиентов). Шаблонный подход к формам — Лаб. №6_3 */
@Component({
  selector: 'tcrm-profile',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="page-head"><h1>Профиль</h1></div>
    @if (user) {
      <form class="card form-card" #f="ngForm" (ngSubmit)="save()" novalidate>
        <div class="field" [class.has-error]="name.invalid && name.touched">
          <label for="name">Имя</label>
          <input id="name" name="name" [(ngModel)]="form.name" #name="ngModel" required minlength="2" />
          @if (name.invalid && name.touched) {
            <span class="form-help-text">Имя обязательно, минимум 2 символа.</span>
          }
        </div>
        <div class="field">
          <label for="email">Email</label>
          <input id="email" name="email" [value]="user.email" disabled />
        </div>
        <div class="field" [class.has-error]="phone.invalid && phone.touched">
          <label for="phone">Телефон</label>
          <input id="phone" name="phone" [(ngModel)]="form.phone" #phone="ngModel" [pattern]="phonePattern" placeholder="+7 (900) 123-45-67" />
          @if (phone.invalid && phone.touched) {
            <span class="form-help-text">Формат: +7 (900) 123-45-67.</span>
          }
        </div>
        <div class="field" [class.has-error]="password.invalid && password.touched">
          <label for="password">Новый пароль</label>
          <input id="password" name="password" type="password" [(ngModel)]="form.password" #password="ngModel" minlength="6" placeholder="Оставьте пустым, чтобы не менять" />
          @if (password.invalid && password.touched) {
            <span class="form-help-text">Пароль должен быть не короче {{ password.errors?.['minlength']?.requiredLength }} символов, сейчас {{ password.errors?.['minlength']?.actualLength }}.</span>
          }
        </div>
        <button type="submit" class="btn btn-primary" [disabled]="f.invalid || saving">Сохранить изменения</button>
      </form>
    }
  `,
})
export class ProfileComponent implements OnInit {
  user: SessionUser | null = null;
  form = { name: '', phone: '', password: '' };
  phonePattern = PHONE_PATTERN;
  saving = false;

  constructor(
    private auth: AuthService,
    private users: UsersService,
    private messages: MessageService,
  ) {}

  ngOnInit(): void {
    this.user = this.auth.user;
    this.form.name = this.user?.name ?? '';
    this.form.phone = this.user?.phone ?? '';
  }

  save(): void {
    if (!this.user) return;
    const changes: { name: string; phone: string; password?: string } = { name: this.form.name.trim(), phone: this.form.phone };
    if (this.form.password) changes.password = this.form.password;
    this.saving = true;
    this.users.patch(this.user.id, changes).subscribe({
      next: () => {
        this.auth.updateSession({ name: changes.name, phone: changes.phone });
        this.user = this.auth.user;
        this.form.password = '';
        this.saving = false;
        this.messages.success('Профиль сохранён.');
      },
      error: () => (this.saving = false),
    });
  }
}
