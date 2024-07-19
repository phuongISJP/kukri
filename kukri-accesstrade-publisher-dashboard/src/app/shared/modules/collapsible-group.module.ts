import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TranslateModule } from '@ngx-translate/core';

import { CollapsibleGroupComponent } from '../components/collapsible-group';

@NgModule({
  declarations: [ CollapsibleGroupComponent ],
  imports: [
    CommonModule,
    TranslateModule.forRoot(),
  ],
  exports: [ CollapsibleGroupComponent ]
})
export class CollapsibleGroupModule {
}
