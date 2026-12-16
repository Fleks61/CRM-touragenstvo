import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { CatalogModule } from '../cabinet/catalog-page/catalog.module';
import { CatalogPageComponent } from '../cabinet/catalog-page/catalog-page.component';
import { SharedModule } from '../shared';
import { PublicComponent } from './public.component';

@NgModule({
  declarations: [PublicComponent],
  imports: [
    SharedModule,
    CatalogModule,
    RouterModule.forChild([{ path: '', component: PublicComponent, children: [{ path: '', component: CatalogPageComponent }] }]),
  ],
})
export class PublicModule {}
