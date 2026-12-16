import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { User } from '../models';
import { BaseApiService } from './base-api.service';

@Injectable({ providedIn: 'root' })
export class UsersService extends BaseApiService<User> {
  constructor(http: HttpClient) {
    super(http, 'users');
  }

  /** Лаб. №6_1: получение пользователя по email (массив → объект) */
  getUserByEmail(email: string): Observable<User | undefined> {
    return this.getAll({ email: email.trim().toLowerCase() }).pipe(map((users) => users[0]));
  }

  getStaff(): Observable<User[]> {
    return this.getAll({ role_ne: 'client' });
  }

  createNewUser(user: User): Observable<User> {
    return this.create(user);
  }
}
