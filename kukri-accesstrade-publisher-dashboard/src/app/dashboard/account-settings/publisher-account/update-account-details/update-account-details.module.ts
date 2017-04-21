import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SingleSelectorModule, LoaderModule, DateRangePickerModule } from '../../../../shared/modules';
import { UpdateAccountDetailsComponent } from './update-account-details.component';
import { MomentService, DateRangePickerService } from '../../../../shared/services';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LoaderModule,
        SingleSelectorModule,
        DateRangePickerModule
    ],
    declarations: [UpdateAccountDetailsComponent],
    exports: [UpdateAccountDetailsComponent],
    providers: [MomentService, DateRangePickerService]
})

export class UpdateAccountDetailsModule { }