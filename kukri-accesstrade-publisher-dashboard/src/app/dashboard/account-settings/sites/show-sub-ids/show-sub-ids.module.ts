import { NgModule } from '@angular/core';

import { BaseModule } from '../../../../shared/modules';
import { ShowSubIdsComponent } from './show-sub-ids.component';
import { DirectivesModule } from '../../../../shared/modules/directives.module';
import { UpdateSubIdsDialogModule } from '../update-sub-ids-dialog/update-sub-ids-dialog.module';

@NgModule({
  imports: [
    BaseModule,
    DirectivesModule,
    UpdateSubIdsDialogModule,
  ],
  declarations: [ ShowSubIdsComponent ],
  exports: [ ShowSubIdsComponent ]
})

export class ShowSubIdsModule {
}
