import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoaderModule } from '../../../../shared/modules';

import { ShowBankAccountComponent } from './show-bank-account.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule
    ],
    declarations: [ShowBankAccountComponent],
    exports: [ShowBankAccountComponent]
})

export class ShowBankAccountModule { }