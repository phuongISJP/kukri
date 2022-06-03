import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';

import { AccountProfileComponent } from './account-profile.component';

@NgModule( {
    imports: [
        BaseModule,
    ],
    declarations: [AccountProfileComponent],
    exports: [AccountProfileComponent]
})

export class AccountProfileModule { }