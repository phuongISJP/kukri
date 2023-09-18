import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';
import { BaseModule } from '../../../../shared/modules';

import { SingleSelectorModule, MultiSelectorModule} from '../../../../shared/modules';
import { UpdateBankAccountComponent } from './update-bank-account.component';
import {NgSelectModule} from "@ng-select/ng-select";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        SingleSelectorModule,
        MultiSelectorModule,
        NgSelectModule,
    ],
    declarations: [UpdateBankAccountComponent],
    exports: [UpdateBankAccountComponent]
})

export class UpdateBankAccountModule { }