import { ChangeDetectionStrategy, Component } from '@angular/core';

import { NavItem } from '../shared';

/** Layout №3: личный кабинет клиента */
@Component({
  selector: 'tcrm-cabinet',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="shell">
      <tcrm-sidebar [items]="nav" subtitle="Личный кабинет"></tcrm-sidebar>
      <div class="shell-main">
        <tcrm-header [profileLink]="['/cabinet', 'profile']"></tcrm-header>
        <main class="content"><router-outlet></router-outlet></main>
      </div>
    </div>
  `,
})
export class CabinetComponent {
  nav: NavItem[] = [
    { label: 'Каталог туров', link: ['/cabinet', 'catalog'] },
    { label: 'Мои поездки', link: ['/cabinet', 'my-bookings'] },
    { label: 'Профиль', link: ['/cabinet', 'profile'] },
  ];
}
