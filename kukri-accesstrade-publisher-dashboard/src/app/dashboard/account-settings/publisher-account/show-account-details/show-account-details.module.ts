import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoaderModule, PipesModule } from '../../../../shared/modules';
import { BaseModule } from '../../../../shared/modules';

import { ShowAccountDetailsComponent } from './show-account-details.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        LoaderModule,
        PipesModule
    ],
    declarations: [ShowAccountDetailsComponent],
    exports: [ShowAccountDetailsComponent]
})

export class ShowAccountDetailsModule { }