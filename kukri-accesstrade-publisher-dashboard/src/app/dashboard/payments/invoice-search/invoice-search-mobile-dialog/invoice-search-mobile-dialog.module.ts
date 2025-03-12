import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import {
    InvoiceSearchMobileDialogComponent
} from './invoice-search-mobile-dialog.component';
import { CommonModule } from '@angular/common';
import { DateRangePickerModule, DirectivesModule } from '../../../../shared/modules';
import { MatRadioModule } from "@angular/material/radio";
import {
    CustomDateRangePickerDirective,
    DateRangePickerDirective
} from "../../../../shared/directives/daterangepicker";

@NgModule( {
    declarations: [InvoiceSearchMobileDialogComponent],
    imports: [
        FormsModule,
        ReactiveFormsModule,
        TranslateModule.forRoot(),
        CommonModule,
        MatRadioModule,
        DateRangePickerModule,
        DirectivesModule,
        DateRangePickerDirective,
        CustomDateRangePickerDirective
    ],
    exports: [InvoiceSearchMobileDialogComponent]
} )
export class InvoiceSearchMobileDialogModule {
}
