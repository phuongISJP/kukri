import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';
import {BaseModule, LoaderModule, PopupModule} from '../../../../shared/modules';

import { SingleSelectorModule, MultiSelectorModule} from '../../../../shared/modules';
import { UpdateBankAccountComponent } from './update-bank-account.component';
import {NgSelectModule} from "@ng-select/ng-select";
import {DirectivesModule} from '../../../../shared/modules/directives.module';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        SingleSelectorModule,
        MultiSelectorModule,
        NgSelectModule,
        LoaderModule,
        PopupModule,
        DirectivesModule
    ],
    declarations: [UpdateBankAccountComponent],
    exports: [UpdateBankAccountComponent]
})

export class UpdateBankAccountModule { }
