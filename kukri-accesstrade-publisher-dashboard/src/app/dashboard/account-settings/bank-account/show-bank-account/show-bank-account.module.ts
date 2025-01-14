import {NgModule} from '@angular/core';
import {BaseModule, MinimumPaymentModule, PipesModule, SingleSelectorModule} from '../../../../shared/modules';
import {ShowBankAccountComponent} from './show-bank-account.component';
import {NgSelectModule} from '@ng-select/ng-select';
import {ReactiveFormsModule} from '@angular/forms';
import {NgxLoadingModule} from 'ngx-loading';
import {DirectivesModule} from "../../../../shared/modules/directives.module";

@NgModule( {
    imports: [
        BaseModule,
        NgSelectModule,
        ReactiveFormsModule,
        SingleSelectorModule,
        NgxLoadingModule,
        DirectivesModule,
        MinimumPaymentModule,
        PipesModule,
    ],
    declarations: [ShowBankAccountComponent],
    exports: [ShowBankAccountComponent]
})

export class ShowBankAccountModule { }
