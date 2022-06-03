import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';

import { AccountInfoComponent } from './account-info.component';

@NgModule( {
    imports: [
        BaseModule,
    ],
    declarations: [AccountInfoComponent],
    exports: [AccountInfoComponent]
})

export class AccountInfoModule { }