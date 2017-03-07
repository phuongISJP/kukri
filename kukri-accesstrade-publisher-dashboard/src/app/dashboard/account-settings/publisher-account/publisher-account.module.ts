import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { PublisherAccountComponent } from './publisher-account.component';
import { UpdatePasswordModule } from './update-password/update-password.module';
import { ShowAccountDetailsModule } from './show-account-details/show-account-details.module';
import { UpdateAccountDetailsModule } from './update-account-details/update-account-details.module';

import { PublisherAccountService, AccountDetailsService, JwtService } from '../../../shared/services';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        UpdatePasswordModule,
        ShowAccountDetailsModule,
        UpdateAccountDetailsModule,
    ],
    providers: [PublisherAccountService, AccountDetailsService, JwtService],
    declarations: [PublisherAccountComponent],
    exports: [PublisherAccountComponent]
})

export class PublisherAccountModule { }