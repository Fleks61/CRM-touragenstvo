import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export interface NavItem {
  label: string;
  link: string[];
}

/** Лаб. №6_2: боковое меню. Пункты — «остановки» маршрута, активная подсвечивается routerLinkActive */
@Component({
  selector: 'tcrm-sidebar',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <aside class="sidebar">
      <a class="brand" [routerLink]="items[0].link">
        <tcrm-icon name="compass" [size]="26"></tcrm-icon>
        <span class="brand-text"><strong>Маршрут</strong><small>{{ subtitle }}</small></span>
      </a>
      <nav aria-label="Основное меню">
        <ul class="route-nav">
          @for (item of items; track item.label) {
            <li routerLinkActive="active">
              <a [routerLink]="item.link">{{ item.label }}</a>
            </li>
          }
        </ul>
      </nav>
    </aside>
  `,
})
export class SidebarComponent {
  @Input({ required: true }) items: NavItem[] = [];
  @Input() subtitle = 'CRM турагентства';
}
