import { NgModule } from '@angular/core';

import { SharedModule } from '../shared';
import { CabinetRoutingModule } from './cabinet-routing.module';
import { CabinetComponent } from './cabinet.component';
import { CatalogModule } from './catalog-page/catalog.module';
import { MyBookingsPageComponent } from './my-bookings-page/my-bookings-page.component';

@NgModule({
  declarations: [CabinetComponent, MyBookingsPageComponent],
  imports: [SharedModule, CatalogModule, CabinetRoutingModule],
})
export class CabinetModule {}
