import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoaderModule } from '../../../../shared/modules';

import { UpdateBankAccountComponent } from './update-bank-account.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule
    ],
    declarations: [UpdateBankAccountComponent],
    exports: [UpdateBankAccountComponent]
})

export class UpdateBankAccountModule { }