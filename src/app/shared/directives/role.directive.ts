import { Directive, Input, OnDestroy, TemplateRef, ViewContainerRef } from '@angular/core';
import { Subscription } from 'rxjs';

import { AuthService } from '../services/auth.service';

/** Структурная директива: *tcrmRole="['admin']" — показывает блок только указанным ролям */
@Directive({ selector: '[tcrmRole]', standalone: false })
export class RoleDirective implements OnDestroy {
  private roles: string[] = [];
  private readonly sub: Subscription;

  constructor(
    private template: TemplateRef<unknown>,
    private container: ViewContainerRef,
    private auth: AuthService,
  ) {
    this.sub = this.auth.user$.subscribe(() => this.render());
  }

  @Input() set tcrmRole(roles: string[]) {
    this.roles = roles;
    this.render();
  }

  private render(): void {
    this.container.clear();
    if (this.auth.hasRole(...this.roles)) {
      this.container.createEmbeddedView(this.template);
    }
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
