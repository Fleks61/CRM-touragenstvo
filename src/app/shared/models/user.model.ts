import { BaseEntity } from './base-entity';
import { Role } from '../enums';

// Лаб. №6_1: модель пользователя (класс с параметрами в конструкторе)
export class User extends BaseEntity {
  constructor(
    public email: string,
    public password: string,
    public name: string,
    public role: Role = Role.Client,
    public phone: string = '',
    public clientId?: number,
    id?: number,
  ) {
    super(id);
  }

  describe(): string {
    return `${this.name} <${this.email}> [${this.role}]`;
  }
}

/** Данные пользователя в сессии (без пароля) */
export interface SessionUser {
  id: number;
  email: string;
  name: string;
  role: Role;
  phone?: string;
  clientId?: number;
}
