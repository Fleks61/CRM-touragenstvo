import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { authGuard, guestGuard, Role } from './shared';

/** Корневые роуты. Модули system, cabinet и auth подгружаются лениво (Лаб. №6) */
const routes: Routes = [
  { path: '', redirectTo: 'tours', pathMatch: 'full' },
  {
    path: 'tours',
    canActivate: [guestGuard],
    loadChildren: () => import('./public/public.module').then((m) => m.PublicModule),
  },
  {
    path: 'system',
    canActivate: [authGuard],
    data: { roles: [Role.Admin, Role.Manager] },
    loadChildren: () => import('./system/system.module').then((m) => m.SystemModule),
  },
  {
    path: 'cabinet',
    canActivate: [authGuard],
    data: { roles: [Role.Client] },
    loadChildren: () => import('./cabinet/cabinet.module').then((m) => m.CabinetModule),
  },
  { path: '', loadChildren: () => import('./auth/auth.module').then((m) => m.AuthModule) },
  { path: '**', redirectTo: 'tours' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
