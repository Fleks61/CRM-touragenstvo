import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Payment } from '../models';
import { BaseApiService } from './base-api.service';

@Injectable({ providedIn: 'root' })
export class PaymentsService extends BaseApiService<Payment> {
  constructor(http: HttpClient) {
    super(http, 'payments');
  }

  getByBooking(bookingId: number): Observable<Payment[]> {
    return this.getAll({ bookingId, _sort: 'date', _order: 'asc' });
  }
}
