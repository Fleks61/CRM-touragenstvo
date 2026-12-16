import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Client } from '../models';
import { BaseApiService } from './base-api.service';

@Injectable({ providedIn: 'root' })
export class ClientsService extends BaseApiService<Client> {
  constructor(http: HttpClient) {
    super(http, 'clients');
  }
}
