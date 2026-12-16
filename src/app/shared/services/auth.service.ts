import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import { Role } from '../enums';
import { SessionUser, User } from '../models';

/** Лаб. №6_1: состояние авторизации + localStorage */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly KEY = 'user';
  private readonly subject = new BehaviorSubject<SessionUser | null>(this.read());
  readonly user$ = this.subject.asObservable();

  get user(): SessionUser | null {
    return this.subject.value;
  }

  login(user: User): void {
    const session: SessionUser = {
      id: user.id as number,
      email: user.email,
      name: user.name,
      role: user.role,
      phone: user.phone,
      clientId: user.clientId,
    };
    window.localStorage.setItem(this.KEY, JSON.stringify(session));
    this.subject.next(session);
  }

  logout(): void {
    window.localStorage.removeItem(this.KEY);
    this.subject.next(null);
  }

  updateSession(changes: Partial<SessionUser>): void {
    if (!this.user) return;
    const session = { ...this.user, ...changes };
    window.localStorage.setItem(this.KEY, JSON.stringify(session));
    this.subject.next(session);
  }

  isLoggedIn(): boolean {
    return this.user !== null;
  }

  hasRole(...roles: string[]): boolean {
    return this.user !== null && roles.includes(this.user.role);
  }

  isStaff(): boolean {
    return this.user?.role === Role.Admin || this.user?.role === Role.Manager;
  }

  /** Стартовая страница после входа зависит от роли */
  homeUrl(): string {
    return this.user?.role === Role.Client ? '/cabinet/catalog' : this.isStaff() ? '/system/dashboard' : '/login';
  }

  private read(): SessionUser | null {
    try {
      return JSON.parse(window.localStorage.getItem(this.KEY) ?? 'null') as SessionUser | null;
    } catch {
      return null;
    }
  }
}
