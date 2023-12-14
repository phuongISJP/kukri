import {NgModule} from '@angular/core';
import {BaseModule, SingleSelectorModule} from '../../../../shared/modules';
import {ShowBankAccountComponent} from './show-bank-account.component';
import {NgSelectModule} from '@ng-select/ng-select';
import {ReactiveFormsModule} from '@angular/forms';
import {NgxLoadingModule} from 'ngx-loading';

@NgModule( {
    imports: [
        BaseModule,
        NgSelectModule,
        ReactiveFormsModule,
        SingleSelectorModule,
        NgxLoadingModule,
    ],
    declarations: [ShowBankAccountComponent],
    exports: [ShowBankAccountComponent]
})

export class ShowBankAccountModule { }
