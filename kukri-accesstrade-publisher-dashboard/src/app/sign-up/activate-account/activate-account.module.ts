import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'

import { LoaderModule } from '../../shared/modules';
import { ActivateAccountComponent } from './activate-account.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        CustomFormsModule,
        LoaderModule
    ],
    declarations: [ActivateAccountComponent],
    exports: [ActivateAccountComponent]
})

export class ActivateAccountModule { }