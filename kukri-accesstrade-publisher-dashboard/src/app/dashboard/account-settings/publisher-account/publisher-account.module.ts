import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { PublisherAccountComponent } from './publisher-account.component';
import { UpdatePasswordModule } from './update-password/update-password.module';

import { PublisherAccountService } from '../../../shared/services';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        UpdatePasswordModule
    ],
    providers: [PublisherAccountService],
    declarations: [PublisherAccountComponent],
    exports: [PublisherAccountComponent]
})

export class PublisherAccountModule { }