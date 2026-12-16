import { Pipe, PipeTransform } from '@angular/core';

import { Money } from '../models';

/** 68000 → «68 000 ₽» */
@Pipe({ name: 'priceRub', standalone: false })
export class PriceRubPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    return Money.fromNumber(value ?? 0).toString();
  }
}
