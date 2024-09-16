import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { PublisherAccountComponent } from './publisher-account.component';
import { UpdatePasswordDialogModule } from './password-block/update-password-dialog/update-password-dialog.module';
import { ShowAccountDetailsModule } from './show-account-details/show-account-details.module';
import { UpdateAccountDetailsModule } from './update-account-details/update-account-details.module';

import { CountryService, PublisherAccountService } from '../../../shared';
import { PasswordBlockModule } from './password-block/password-block.module';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        UpdatePasswordDialogModule,
        ShowAccountDetailsModule,
        UpdateAccountDetailsModule,
        PasswordBlockModule
    ],
    providers: [PublisherAccountService, CountryService],
    declarations: [PublisherAccountComponent],
    exports: [PublisherAccountComponent]
})

export class PublisherAccountModule { }
