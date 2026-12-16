import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';

import { MessageService } from '../services/message.service';

/** Лаб. №6_3: ошибка для пользователя, если сервер недоступен или ответил ошибкой */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const messages = inject(MessageService);
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const text =
        error.status === 0
          ? 'Сервер недоступен. Запустите json-server командой npm run server и повторите действие.'
          : `Сервер вернул ошибку ${error.status}. Повторите действие позже.`;
      messages.error(text);
      return throwError(() => error);
    }),
  );
};
