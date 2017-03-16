import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SingleSelectorModule, LoaderModule } from '../../../../shared/modules';
import { DatepickerModule } from 'ng2-bootstrap/datepicker'

import { UpdateAccountDetailsComponent } from './update-account-details.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LoaderModule,
        SingleSelectorModule,
        DatepickerModule
    ],
    declarations: [UpdateAccountDetailsComponent],
    exports: [UpdateAccountDetailsComponent]
})

export class UpdateAccountDetailsModule { }