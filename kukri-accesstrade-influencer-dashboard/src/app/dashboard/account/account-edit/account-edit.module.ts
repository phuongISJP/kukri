import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule } from '../../../shared/modules';

import { AccountEditComponent } from './account-edit.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule
    ],
    declarations: [AccountEditComponent],
    exports: [AccountEditComponent]
})

export class AccountEditModule { }