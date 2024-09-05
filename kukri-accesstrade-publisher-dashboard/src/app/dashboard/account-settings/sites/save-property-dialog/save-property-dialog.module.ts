import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';

import {
    BaseModule,
    MultiSelectorModule,
    SingleSelectorModule
} from '../../../../shared/modules';
import { SavePropertyDialogComponent } from './save-property-dialog.component';
import { MatDialogModule } from '@angular/material';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        SingleSelectorModule,
        MultiSelectorModule,
        MatDialogModule,
        ReactiveFormsModule
    ],
    declarations: [SavePropertyDialogComponent],
    exports: [SavePropertyDialogComponent],
    entryComponents: [SavePropertyDialogComponent]
} )

export class SavePropertyDialogModule {}
