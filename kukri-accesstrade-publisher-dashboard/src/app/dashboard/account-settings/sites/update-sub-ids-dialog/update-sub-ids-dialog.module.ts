import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';

import { BaseModule } from '../../../../shared/modules';
import { UpdateSubIdsDialogComponent } from './update-sub-ids-dialog.component';
import { DirectivesModule } from '../../../../shared/modules/directives.module';

@NgModule({
  imports: [
    BaseModule,
    ReactiveFormsModule,
    MatInputModule,
    DirectivesModule
  ],
  declarations: [ UpdateSubIdsDialogComponent ],
  entryComponents: [ UpdateSubIdsDialogComponent ],
  exports: [ UpdateSubIdsDialogComponent ]
})

export class UpdateSubIdsDialogModule {
}
