import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Params, Router } from '@angular/router';

import { AuthService, Message, UsersService } from '../../shared';

/** Лаб. №6_1: реактивная форма входа */
@Component({
  selector: 'tcrm-login',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {
  form!: FormGroup<{ email: FormControl<string>; password: FormControl<string> }>;
  message = new Message('danger', '');
  loading = false;

  readonly demo = [
    { label: 'Администратор', email: 'admin@travel.ru', password: 'admin123' },
    { label: 'Менеджер', email: 'anna@travel.ru', password: 'manager123' },
    { label: 'Клиент', email: 'ivan@mail.ru', password: 'client123' },
  ];

  constructor(
    private usersService: UsersService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.form = new FormGroup({
      email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
      password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(6)] }),
    });

    this.route.queryParams.subscribe((params: Params) => {
      if (params['nowCanLogin']) {
        this.showMessage({ text: 'Регистрация прошла успешно. Теперь вы можете войти.', type: 'success' });
      }
    });
  }

  get email() {
    return this.form.controls.email;
  }

  get password() {
    return this.form.controls.password;
  }

  fillDemo(account: { email: string; password: string }): void {
    this.form.setValue({ email: account.email, password: account.password });
  }

  onSubmit(): void {
    const formData = this.form.getRawValue();
    this.loading = true;
    this.usersService.getUserByEmail(formData.email).subscribe({
      next: (user) => {
        this.loading = false;
        if (!user) {
          this.showMessage({ text: 'Пользователь с таким email не найден.', type: 'danger' });
        } else if (user.password !== formData.password) {
          this.showMessage({ text: 'Неверный пароль.', type: 'danger' });
        } else {
          this.message.text = '';
          this.authService.login(user);
          const tour = this.route.snapshot.queryParamMap.get('tour');
          const home = this.authService.homeUrl();
          this.router.navigate([home], { queryParams: home.startsWith('/cabinet') && tour ? { tour } : {} });
        }
      },
      error: () => (this.loading = false),
    });
  }

  private showMessage(message: Message): void {
    this.message = message;
    window.setTimeout(() => (this.message.text = ''), 5000);
  }
}
