import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SingleSelectorModule,  DateRangePickerModule } from '../../../../shared/modules';
import { UpdateAccountDetailsComponent } from './update-account-details.component';
import { MomentService, DateRangePickerService } from '../../../../shared/services';
import { BaseModule } from '../../../../shared/modules';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        SingleSelectorModule,
        DateRangePickerModule
    ],
    declarations: [UpdateAccountDetailsComponent],
    exports: [UpdateAccountDetailsComponent]
})

export class UpdateAccountDetailsModule { }