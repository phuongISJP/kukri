import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'

import { UpdateSubIdComponent } from './update-sub-id.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        CustomFormsModule
    ],
    declarations: [UpdateSubIdComponent],
    exports: [UpdateSubIdComponent]
})

export class UpdateSubIdModule { }