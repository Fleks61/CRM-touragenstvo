import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'tcrm-root',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <router-outlet></router-outlet>
    <tcrm-toast></tcrm-toast>
    <tcrm-confirm-dialog></tcrm-confirm-dialog>
  `,
})
export class AppComponent {}
