import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { TourRequest } from '../models';
import { BaseApiService } from './base-api.service';

@Injectable({ providedIn: 'root' })
export class RequestsService extends BaseApiService<TourRequest> {
  constructor(http: HttpClient) {
    super(http, 'requests');
  }

  getByClient(clientId: number): Observable<TourRequest[]> {
    return this.getAll({ clientId, _sort: 'createdAt', _order: 'desc' });
  }
}
