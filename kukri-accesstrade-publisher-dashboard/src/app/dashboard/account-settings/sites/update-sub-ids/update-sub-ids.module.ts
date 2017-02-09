import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'

import { UpdateSubIdsComponent } from './update-sub-ids.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        CustomFormsModule
    ],
    declarations: [UpdateSubIdsComponent],
    exports: [UpdateSubIdsComponent]
})

export class UpdateSubIdsModule { }