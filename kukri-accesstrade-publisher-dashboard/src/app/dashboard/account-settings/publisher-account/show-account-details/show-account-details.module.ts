import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoaderModule, PipesModule } from '../../../../shared/modules';

import { ShowAccountDetailsComponent } from './show-account-details.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LoaderModule,
        PipesModule
    ],
    declarations: [ShowAccountDetailsComponent],
    exports: [ShowAccountDetailsComponent]
})

export class ShowAccountDetailsModule { }