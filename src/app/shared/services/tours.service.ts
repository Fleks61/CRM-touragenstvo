import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Tour } from '../models';
import { BaseApiService } from './base-api.service';

@Injectable({ providedIn: 'root' })
export class ToursService extends BaseApiService<Tour> {
  constructor(http: HttpClient) {
    super(http, 'tours');
  }
}
