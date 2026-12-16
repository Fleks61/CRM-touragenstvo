import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared';
import { CatalogPageComponent } from './catalog-page.component';

/** Каталог туров: общий для гостя и личного кабинета клиента */
@NgModule({
  declarations: [CatalogPageComponent],
  imports: [SharedModule],
  exports: [CatalogPageComponent],
})
export class CatalogModule {}
