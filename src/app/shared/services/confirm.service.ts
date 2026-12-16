import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ConfirmState {
  text: string;
  resolve: (answer: boolean) => void;
}

/** Диалог подтверждения: await confirm.ask('Удалить?') */
@Injectable({ providedIn: 'root' })
export class ConfirmService {
  readonly state$ = new BehaviorSubject<ConfirmState | null>(null);

  ask(text: string): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      this.state$.next({
        text,
        resolve: (answer) => {
          this.state$.next(null);
          resolve(answer);
        },
      });
    });
  }
}
