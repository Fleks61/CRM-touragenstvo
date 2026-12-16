import { ChangeDetectionStrategy, Component } from '@angular/core';

import { NavItem } from '../shared';

/** Layout №2: рабочее место сотрудника (боковое меню + шапка + контент) */
@Component({
  selector: 'tcrm-system',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="shell">
      <tcrm-sidebar [items]="nav" subtitle="Рабочее место"></tcrm-sidebar>
      <div class="shell-main">
        <tcrm-header [profileLink]="['/system', 'profile']"></tcrm-header>
        <main class="content"><router-outlet></router-outlet></main>
      </div>
    </div>
  `,
})
export class SystemComponent {
  nav: NavItem[] = [
    { label: 'Панель управления', link: ['/system', 'dashboard'] },
    { label: 'Заявки', link: ['/system', 'requests'] },
    { label: 'Клиенты', link: ['/system', 'clients'] },
    { label: 'Туры', link: ['/system', 'tours'] },
    { label: 'Бронирования', link: ['/system', 'bookings'] },
  ];
}
