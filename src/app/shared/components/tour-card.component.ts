import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { Tour } from '../models';

/** Карточка тура: слот для кнопок передаётся через ng-content */
@Component({
  selector: 'tcrm-tour-card',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <article class="tour-card">
      <div
        class="tour-cover"
        [style.background-image]="'url(' + tour.image + '), linear-gradient(135deg, #1f3b63, #2c5f8a 60%, #3f7fae)'"
      >
        <span class="tour-badge">{{ tour.category | statusLabel }}</span>
      </div>
      <div class="tour-body">
        <h3>{{ tour.title }}</h3>
        <p class="muted">{{ tour.country }}, {{ tour.city }} · {{ '★'.repeat(tour.hotelStars) }}</p>
        <p class="tour-desc">{{ tour.description }}</p>
        <dl class="tour-facts">
          <div><dt>Вылет</dt><dd>{{ tour.dateFrom | date: 'd MMM y' }}</dd></div>
          <div><dt>Длительность</dt><dd>{{ tour.days | days }}</dd></div>
          <div><dt>Свободно</dt><dd [tcrmSeats]="tour.seatsLeft">{{ tour.seatsLeft }} из {{ tour.seats }}</dd></div>
        </dl>
        <div class="tour-foot">
          <strong class="price">{{ tour.price | priceRub }}</strong>
          <span class="muted">за человека</span>
        </div>
        <div class="tour-actions"><ng-content></ng-content></div>
      </div>
    </article>
  `,
})
export class TourCardComponent {
  @Input({ required: true }) tour!: Tour;
}
