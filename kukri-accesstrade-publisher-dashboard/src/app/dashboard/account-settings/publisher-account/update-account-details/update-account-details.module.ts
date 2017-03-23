import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SingleSelectorModule, LoaderModule } from '../../../../shared/modules';

import { UpdateAccountDetailsComponent } from './update-account-details.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LoaderModule,
        SingleSelectorModule
    ],
    declarations: [UpdateAccountDetailsComponent],
    exports: [UpdateAccountDetailsComponent]
})

export class UpdateAccountDetailsModule { }