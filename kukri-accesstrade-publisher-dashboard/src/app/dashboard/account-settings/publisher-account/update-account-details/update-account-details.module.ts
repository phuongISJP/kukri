import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule, DateRangePickerModule, SingleSelectorModule } from '../../../../shared/modules';
import { UpdateAccountDetailsComponent } from './update-account-details.component';
import { UpdateCorporateAccountComponent } from './update-corporate-account/update-corporate-account.component';
import { UpdateIndividualAccountComponent } from './update-individual-account/update-individual-account.component';
import { DirectivesModule } from '../../../../shared/modules';
import { MatDialogModule } from "@angular/material/dialog";
import {
    CustomDateRangePickerDirective,
    DateRangePickerDirective
} from "../../../../shared/directives/daterangepicker";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        SingleSelectorModule,
        DateRangePickerModule,
        MatDialogModule,
        DirectivesModule,
        MatDialogModule,
        DateRangePickerDirective,
        CustomDateRangePickerDirective
    ],
    declarations: [UpdateAccountDetailsComponent, UpdateCorporateAccountComponent, UpdateIndividualAccountComponent],
    exports: [UpdateAccountDetailsComponent]
} )

export class UpdateAccountDetailsModule {

}
