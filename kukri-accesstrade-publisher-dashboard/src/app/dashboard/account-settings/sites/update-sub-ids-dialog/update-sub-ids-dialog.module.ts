import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';

import { BaseModule, DirectivesModule } from '../../../../shared/modules';
import { UpdateSubIdsDialogComponent } from './update-sub-ids-dialog.component';

@NgModule({
    imports: [
        BaseModule,
        ReactiveFormsModule,
        MatInputModule,
        DirectivesModule
    ],
    declarations: [UpdateSubIdsDialogComponent],
    exports: [UpdateSubIdsDialogComponent]
})

export class UpdateSubIdsDialogModule {
}
