import { NgModule } from '@angular/core';

import { SharedModule } from '../shared';
import { BookingDetailPageComponent } from './booking-detail-page/booking-detail-page.component';
import { BookingsPageComponent } from './bookings-page/bookings-page.component';
import { ClientsPageComponent } from './clients-page/clients-page.component';
import { DashboardPageComponent } from './dashboard-page/dashboard-page.component';
import { RequestsPageComponent } from './requests-page/requests-page.component';
import { SystemRoutingModule } from './system-routing.module';
import { SystemComponent } from './system.component';
import { ToursPageComponent } from './tours-page/tours-page.component';

@NgModule({
  declarations: [
    SystemComponent,
    DashboardPageComponent,
    RequestsPageComponent,
    ClientsPageComponent,
    ToursPageComponent,
    BookingsPageComponent,
    BookingDetailPageComponent,
  ],
  imports: [SharedModule, SystemRoutingModule],
})
export class SystemModule {}
