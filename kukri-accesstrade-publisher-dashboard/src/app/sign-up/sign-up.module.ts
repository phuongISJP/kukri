import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'

import { LoaderModule } from '../shared/modules';
import { ActivateAccountModule } from './activate-account/activate-account.module';
import { SignUpComponent } from './sign-up.component';


@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        CustomFormsModule,
        LoaderModule,
        ActivateAccountModule
    ],
    declarations: [SignUpComponent],
    exports: [SignUpComponent]
})

export class SignUpModule { }