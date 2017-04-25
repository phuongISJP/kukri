import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'
import { LoaderModule } from '../../../../shared/modules';

import { UpdatePasswordComponent } from './update-password.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        CustomFormsModule,
        LoaderModule
    ],
    declarations: [UpdatePasswordComponent],
    exports: [UpdatePasswordComponent]
})

export class UpdatePasswordModule { }