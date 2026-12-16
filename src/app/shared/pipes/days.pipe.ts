import { Pipe, PipeTransform } from '@angular/core';

/** 1 → «1 день», 3 → «3 дня», 7 → «7 дней» */
@Pipe({ name: 'days', standalone: false })
export class DaysPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    const n = Math.abs(value ?? 0);
    const last = n % 10;
    const lastTwo = n % 100;
    const word = lastTwo >= 11 && lastTwo <= 14 ? 'дней' : last === 1 ? 'день' : last >= 2 && last <= 4 ? 'дня' : 'дней';
    return `${n} ${word}`;
  }
}
