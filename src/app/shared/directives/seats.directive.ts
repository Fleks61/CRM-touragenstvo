import { Directive, HostBinding, Input } from '@angular/core';

/** Подсвечивает остаток мест: мало мест — предупреждение, нет мест — ошибка */
@Directive({ selector: '[tcrmSeats]', standalone: false })
export class SeatsDirective {
  @Input('tcrmSeats') seatsLeft = 0;

  @HostBinding('class.seats-low') get low(): boolean {
    return this.seatsLeft > 0 && this.seatsLeft <= 5;
  }

  @HostBinding('class.seats-out') get out(): boolean {
    return this.seatsLeft <= 0;
  }
}
