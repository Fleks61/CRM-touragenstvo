import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

import { Message, MessageType } from '../models';

/** Глобальные сообщения для пользователя (успех / ошибка сервера) */
@Injectable({ providedIn: 'root' })
export class MessageService {
  private readonly subject = new Subject<Message>();
  readonly messages$ = this.subject.asObservable();

  show(text: string, type: MessageType = 'danger'): void {
    this.subject.next(new Message(type, text));
  }

  success(text: string): void {
    this.show(text, 'success');
  }

  error(text: string): void {
    this.show(text, 'danger');
  }
}
