import { NgModule } from '@angular/core';
import { InvoiceSearchComponent } from './invoice-search.component';
import {
    InvoiceSearchMobileDialogModule
} from './invoice-search-mobile-dialog/invoice-search-mobile-dialog.module';
import { DateRangePickerModule, DirectivesModule, } from '../../../shared/modules';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import {
    CustomDateRangePickerDirective,
    DateRangePickerDirective
} from "../../../shared/directives/daterangepicker";
import {NgbDropdownModule} from "@ng-bootstrap/ng-bootstrap";

@NgModule( {
    declarations: [InvoiceSearchComponent],
    imports: [
        InvoiceSearchMobileDialogModule,
        DirectivesModule,
        FormsModule,
        TranslateModule.forRoot(),
        CommonModule,
        MatInputModule,
        DateRangePickerModule,
        ReactiveFormsModule,
        DateRangePickerDirective,
        CustomDateRangePickerDirective,
        NgbDropdownModule,
    ],
    exports: [InvoiceSearchComponent],
} )
export class InvoiceSearchModule {
}
