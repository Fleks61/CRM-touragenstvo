import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ProfileComponent } from '../shared/components/profile.component';
import { CabinetComponent } from './cabinet.component';
import { CatalogPageComponent } from './catalog-page/catalog-page.component';
import { MyBookingsPageComponent } from './my-bookings-page/my-bookings-page.component';

const routes: Routes = [
  {
    path: '',
    component: CabinetComponent,
    children: [
      { path: '', redirectTo: 'catalog', pathMatch: 'full' },
      { path: 'catalog', component: CatalogPageComponent },
      { path: 'my-bookings', component: MyBookingsPageComponent },
      { path: 'profile', component: ProfileComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CabinetRoutingModule {}
