import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

@Component({
  selector: 'tcrm-header',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <header class="topbar">
      <!-- Лаб. №6_2: дата через pipe date -->
      <div class="topbar-date">{{ date | date: 'EEEE, d MMMM y' }}</div>
      @if (auth.user$ | async; as user) {
        <div class="profile" tcrmDropdown>
          <button type="button" class="profile-btn" aria-haspopup="true">
            <span class="avatar">{{ user.name.charAt(0) }}</span>
            <span class="profile-name">{{ user.name }}<small>{{ user.role | statusLabel }}</small></span>
            <tcrm-icon name="chevron" [size]="16"></tcrm-icon>
          </button>
          <div class="dropdown-menu">
            <a class="dropdown-item" [routerLink]="profileLink"><tcrm-icon name="user"></tcrm-icon>Профиль</a>
            <div class="dropdown-divider"></div>
            <a class="dropdown-item" (click)="onLogout()" tabindex="0" (keydown.enter)="onLogout()">
              <tcrm-icon name="logout"></tcrm-icon>Выйти
            </a>
          </div>
        </div>
      }
    </header>
  `,
})
export class HeaderComponent {
  @Input() profileLink: string[] = ['/system', 'profile'];
  date: Date = new Date();

  constructor(
    public auth: AuthService,
    private router: Router,
  ) {}

  onLogout(): void {
    this.auth.logout();
    this.router.navigate(['/tours']);
  }
}
