import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, of, switchMap } from 'rxjs';

import { BookingStatus } from '../enums';
import { Booking } from '../models';
import { BaseApiService } from './base-api.service';
import { ToursService } from './tours.service';

@Injectable({ providedIn: 'root' })
export class BookingsService extends BaseApiService<Booking> {
  constructor(
    http: HttpClient,
    private tours: ToursService,
  ) {
    super(http, 'bookings');
  }

  getByClient(clientId: number): Observable<Booking[]> {
    return this.getAll({ clientId, _sort: 'createdAt', _order: 'desc' });
  }

  /** Смена статуса с пересчётом свободных мест в туре (при отмене места возвращаются) */
  changeStatus(booking: Booking, status: BookingStatus): Observable<Booking> {
    const count = booking.travelers.length;
    const wasCancelled = booking.status === BookingStatus.Cancelled;
    const willCancel = status === BookingStatus.Cancelled;
    const delta = willCancel && !wasCancelled ? count : !willCancel && wasCancelled ? -count : 0;

    return this.patch(booking.id as number, { status }).pipe(
      switchMap((updated) =>
        delta === 0
          ? of(updated)
          : this.tours.getById(booking.tourId).pipe(
              switchMap((tour) =>
                this.tours.patch(tour.id as number, {
                  seatsLeft: Math.max(0, Math.min(tour.seats, tour.seatsLeft + delta)),
                }),
              ),
              map(() => updated),
            ),
      ),
    );
  }

  /** После изменения платежей: оплачено полностью → «Оплачено», иначе «Подтверждено» */
  syncPaymentStatus(booking: Booking, paid: number): Observable<Booking> {
    if (booking.status === BookingStatus.Cancelled) return of(booking);
    if (paid >= booking.total && booking.status !== BookingStatus.Paid) {
      return this.changeStatus(booking, BookingStatus.Paid);
    }
    if (paid < booking.total && booking.status === BookingStatus.Paid) {
      return this.changeStatus(booking, BookingStatus.Confirmed);
    }
    if (paid > 0 && booking.status === BookingStatus.New) {
      return this.changeStatus(booking, BookingStatus.Confirmed);
    }
    return of(booking);
  }
}
