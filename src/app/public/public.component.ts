import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Layout для гостя: шапка с входом и каталог туров */
@Component({
  selector: 'tcrm-public',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <header class="public-bar">
      <a class="brand" routerLink="/tours">
        <tcrm-icon name="compass" [size]="26"></tcrm-icon>
        <span class="brand-text"><strong>Маршрут</strong><small>Турагентство</small></span>
      </a>
      <nav class="public-actions">
        <a class="btn btn-ghost" routerLink="/login">Войти</a>
        <a class="btn btn-primary" routerLink="/registration">Регистрация</a>
      </nav>
    </header>
    <main class="content public-content"><router-outlet></router-outlet></main>
  `,
})
export class PublicComponent {}
