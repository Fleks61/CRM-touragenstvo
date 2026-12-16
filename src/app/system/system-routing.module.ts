import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ProfileComponent } from '../shared/components/profile.component';
import { BookingDetailPageComponent } from './booking-detail-page/booking-detail-page.component';
import { BookingsPageComponent } from './bookings-page/bookings-page.component';
import { ClientsPageComponent } from './clients-page/clients-page.component';
import { DashboardPageComponent } from './dashboard-page/dashboard-page.component';
import { RequestsPageComponent } from './requests-page/requests-page.component';
import { SystemComponent } from './system.component';
import { ToursPageComponent } from './tours-page/tours-page.component';

// Корневой компонент — layout с боковым меню, страницы лежат в children
const routes: Routes = [
  {
    path: '',
    component: SystemComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardPageComponent },
      { path: 'requests', component: RequestsPageComponent },
      { path: 'clients', component: ClientsPageComponent },
      { path: 'tours', component: ToursPageComponent },
      { path: 'bookings', component: BookingsPageComponent },
      { path: 'bookings/:id', component: BookingDetailPageComponent },
      { path: 'profile', component: ProfileComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SystemRoutingModule {}
