import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import {
    InvoiceSearchMobileDialogComponent
} from './invoice-search-mobile-dialog.component';
import { CommonModule } from '@angular/common';
import { MatRadioModule } from '@angular/material';
import { DateRangePickerModule } from '../../../../shared/modules';

@NgModule( {
    declarations: [InvoiceSearchMobileDialogComponent],
    imports: [
        FormsModule,
        ReactiveFormsModule,
        TranslateModule,
        CommonModule,
        MatRadioModule,
        DateRangePickerModule
    ],
    exports: [InvoiceSearchMobileDialogComponent],
    entryComponents: [InvoiceSearchMobileDialogComponent]
} )
export class InvoiceSearchMobileDialogModule {
}
