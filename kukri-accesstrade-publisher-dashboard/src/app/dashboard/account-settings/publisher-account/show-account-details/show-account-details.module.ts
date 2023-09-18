import {NgModule} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {BaseModule, LoaderModule, PipesModule} from '../../../../shared/modules';

import {ShowAccountDetailsComponent} from './show-account-details.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        LoaderModule,
        PipesModule,
    ],
    declarations: [ShowAccountDetailsComponent],
    exports: [ShowAccountDetailsComponent]
})

export class ShowAccountDetailsModule { }