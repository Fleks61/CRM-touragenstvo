import { Pipe, PipeTransform } from '@angular/core';

import { BookingStatus, PaymentMethod, RequestStatus, Role, TOUR_CATEGORY_LABELS, TourCategory } from '../enums';

const LABELS: Record<string, string> = {
  [BookingStatus.New]: 'Новая',
  [BookingStatus.Confirmed]: 'Подтверждена',
  [BookingStatus.Paid]: 'Оплачена',
  [BookingStatus.Cancelled]: 'Отменена',
  [RequestStatus.InWork]: 'В работе',
  [RequestStatus.Done]: 'Обработана',
  [RequestStatus.Rejected]: 'Отклонена',
  [PaymentMethod.Card]: 'Банковская карта',
  [PaymentMethod.Cash]: 'Наличные',
  [PaymentMethod.Transfer]: 'Перевод',
  [Role.Admin]: 'Администратор',
  [Role.Manager]: 'Менеджер',
  [Role.Client]: 'Клиент',
};

/** Код статуса / метода / роли → русская подпись; для категорий тура передаётся число */
@Pipe({ name: 'statusLabel', standalone: false })
export class StatusLabelPipe implements PipeTransform {
  transform(value: string | number | null | undefined): string {
    if (typeof value === 'number') return TOUR_CATEGORY_LABELS[value as TourCategory] ?? '';
    return (value && LABELS[value]) || value || '';
  }
}
