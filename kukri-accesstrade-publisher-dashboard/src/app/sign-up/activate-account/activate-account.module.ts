import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'

import { BaseModule } from '../../shared/modules';
import { ActivateAccountComponent } from './activate-account.component';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule
    ],
    declarations: [ActivateAccountComponent],
    exports: [ActivateAccountComponent]
})

export class ActivateAccountModule { }