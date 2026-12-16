import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'tcrm-pager',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @if (pages > 1) {
      <nav class="pager" aria-label="Страницы">
        <button type="button" class="btn btn-ghost btn-sm" [disabled]="page <= 1" (click)="go(page - 1)">Назад</button>
        @for (p of pageList; track p) {
          <button type="button" class="pager-num" [class.active]="p === page" (click)="go(p)">{{ p }}</button>
        }
        <button type="button" class="btn btn-ghost btn-sm" [disabled]="page >= pages" (click)="go(page + 1)">Вперёд</button>
      </nav>
    }
  `,
})
export class PagerComponent {
  @Input() total = 0;
  @Input() pageSize = 8;
  @Input() page = 1;
  @Output() pageChange = new EventEmitter<number>();

  get pages(): number {
    return Math.max(1, Math.ceil(this.total / this.pageSize));
  }

  get pageList(): number[] {
    return Array.from({ length: this.pages }, (_, i) => i + 1);
  }

  go(p: number): void {
    this.pageChange.emit(Math.min(Math.max(1, p), this.pages));
  }
}
