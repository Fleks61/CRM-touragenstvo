import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ConfirmService } from '../services/confirm.service';

@Component({
  selector: 'tcrm-confirm-dialog',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @if (confirm.state$ | async; as state) {
      <div class="modal-backdrop" (click)="state.resolve(false)">
        <div class="modal modal-sm" role="alertdialog" (click)="$event.stopPropagation()">
          <p class="modal-text">{{ state.text }}</p>
          <div class="modal-actions">
            <button type="button" class="btn btn-ghost" (click)="state.resolve(false)">Отмена</button>
            <button type="button" class="btn btn-danger" (click)="state.resolve(true)">Подтвердить</button>
          </div>
        </div>
      </div>
    }
  `,
})
export class ConfirmDialogComponent {
  constructor(public confirm: ConfirmService) {}
}
