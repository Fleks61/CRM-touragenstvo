import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { IEntity } from '../models';
import { Log } from '../utils';

export const API_URL = 'https://crm-backend-qkee.onrender.com';

export type QueryParams = Record<string, string | number | boolean | undefined | null>;

function toHttpParams(params: QueryParams): HttpParams {
  let result = new HttpParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      result = result.set(key, String(value));
    }
  }
  return result;
}

/**
 * Лаб. №3 (Generics) + №6_3: базовый сервис CRUD для json-server.
 * GET, POST, PUT, PATCH, DELETE реализованы один раз для любой сущности T.
 */
export abstract class BaseApiService<T extends IEntity> {
  protected constructor(
    protected http: HttpClient,
    private readonly endpoint: string,
  ) {}

  protected get url(): string {
    return `${API_URL}/${this.endpoint}`;
  }

  /** GET /endpoint?param=value (поддерживаются _sort, _order, q и фильтры json-server) */
  getAll(params: QueryParams = {}): Observable<T[]> {
    return this.http.get<T[]>(this.url, { params: toHttpParams(params) });
  }

  getById(id: number): Observable<T> {
    return this.http.get<T>(`${this.url}/${id}`);
  }

  /** POST */
  @Log()
  create(item: Omit<T, 'id'>): Observable<T> {
    return this.http.post<T>(this.url, item);
  }

  /** PUT — полная замена записи */
  @Log()
  update(id: number, item: T): Observable<T> {
    return this.http.put<T>(`${this.url}/${id}`, item);
  }

  /** PATCH — изменение отдельных полей */
  @Log()
  patch(id: number, changes: Partial<T>): Observable<T> {
    return this.http.patch<T>(`${this.url}/${id}`, changes);
  }

  /** DELETE */
  @Log()
  remove(id: number): Observable<object> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
