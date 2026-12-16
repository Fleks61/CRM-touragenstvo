import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap } from 'rxjs';

import { ClientsService, phoneValidator, Role, todayIso, User, UsersService } from '../../shared';

/** Лаб. №6_1: реактивная форма регистрации + асинхронный валидатор email */
@Component({
  selector: 'tcrm-registration',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './registration.component.html',
})
export class RegistrationComponent implements OnInit {
  form!: FormGroup<{
    name: FormControl<string>;
    email: FormControl<string>;
    phone: FormControl<string>;
    password: FormControl<string>;
    agree: FormControl<boolean>;
  }>;
  loading = false;

  get hasChosenTour(): boolean {
    return this.route.snapshot.queryParamMap.has('tour');
  }

  constructor(
    private usersService: UsersService,
    private clientsService: ClientsService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.form = new FormGroup({
      name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
      email: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
        asyncValidators: [this.forbiddenEmails.bind(this)],
      }),
      phone: new FormControl('', { nonNullable: true, validators: [Validators.required, phoneValidator] }),
      password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(6)] }),
      agree: new FormControl(false, { nonNullable: true, validators: [Validators.requiredTrue] }),
    });
  }

  get name() { return this.form.controls.name; }
  get email() { return this.form.controls.email; }
  get phone() { return this.form.controls.phone; }
  get password() { return this.form.controls.password; }

  /** Асинхронный валидатор: email уже занят, если сервер вернул пользователя */
  forbiddenEmails(control: AbstractControl): Promise<ValidationErrors | null> {
    return new Promise((resolve) => {
      this.usersService.getUserByEmail(control.value as string).subscribe({
        next: (user) => resolve(user ? { forbiddenEmail: true } : null),
        error: () => resolve(null),
      });
    });
  }

  onSubmit(): void {
    const { name, email, phone, password } = this.form.getRawValue();
    const mail = email.trim().toLowerCase();
    this.loading = true;

    // Регистрация создаёт карточку клиента в CRM и учётную запись, связанную с ней
    this.clientsService
      .create({ fullName: name.trim(), phone, email: mail, birthDate: '', passport: '', source: 'Сайт', managerId: null, notes: '', createdAt: todayIso() })
      .pipe(switchMap((client) => this.usersService.createNewUser(new User(mail, password, name.trim(), Role.Client, phone, client.id))))
      .subscribe({
        next: () => this.router.navigate(['/login'], { queryParams: { nowCanLogin: true }, queryParamsHandling: 'merge' }),
        error: () => (this.loading = false),
      });
  }
}
