import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

/** Закрывает раздел от неавторизованных; роли берутся из data: { roles: [...] } */
export const authGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }
  const roles = route.data['roles'] as string[] | undefined;
  if (roles && !auth.hasRole(...roles)) {
    return router.createUrlTree([auth.homeUrl()]);
  }
  return true;
};

/** Страницы входа и регистрации недоступны, если пользователь уже вошёл */
export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.isLoggedIn() ? inject(Router).createUrlTree([auth.homeUrl()]) : true;
};
