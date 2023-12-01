import { NgModule } from '@angular/core';
import { BaseModule } from '../../../../shared/modules';

import { ShowBankAccountComponent } from './show-bank-account.component';
import {NgxLoadingModule} from 'ngx-loading';

@NgModule( {
    imports: [
        BaseModule,
        NgxLoadingModule,
    ],
    declarations: [ShowBankAccountComponent],
    exports: [ShowBankAccountComponent]
})

export class ShowBankAccountModule { }
