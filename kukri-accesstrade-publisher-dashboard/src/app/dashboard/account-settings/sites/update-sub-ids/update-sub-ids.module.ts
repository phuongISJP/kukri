import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'
import { BaseModule } from '../../../../shared/modules';

import { UpdateSubIdsComponent } from './update-sub-ids.component';
import { MatInputModule } from "@angular/material/input";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        ReactiveFormsModule,
        MatInputModule
    ],
    declarations: [UpdateSubIdsComponent],
    exports: [UpdateSubIdsComponent]
})

export class UpdateSubIdsModule { }