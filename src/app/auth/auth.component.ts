import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Layout №1: страницы входа и регистрации */
@Component({
  selector: 'tcrm-auth',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './auth.component.html',
})
export class AuthComponent {}
