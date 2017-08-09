import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'
import { BaseModule } from '../../../../shared/modules';

import { UpdateSubIdsComponent } from './update-sub-ids.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule
    ],
    declarations: [UpdateSubIdsComponent],
    exports: [UpdateSubIdsComponent]
})

export class UpdateSubIdsModule { }