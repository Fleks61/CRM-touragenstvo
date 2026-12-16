import { ChangeDetectionStrategy, Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';

import { Message } from '../models';
import { MessageService } from '../services/message.service';

@Component({
  selector: 'tcrm-toast',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="toast-stack" aria-live="polite">
      @for (m of list; track m) {
        <div class="toast toast-{{ m.type }}" (click)="close(m)">{{ m.text }}</div>
      }
    </div>
  `,
})
export class ToastComponent implements OnInit, OnDestroy {
  list: Message[] = [];
  private sub?: Subscription;

  constructor(private messages: MessageService) {}

  ngOnInit(): void {
    this.sub = this.messages.messages$.subscribe((m) => {
      this.list = [...this.list, m];
      window.setTimeout(() => this.close(m), 5000);
    });
  }

  close(m: Message): void {
    this.list = this.list.filter((x) => x !== m);
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
