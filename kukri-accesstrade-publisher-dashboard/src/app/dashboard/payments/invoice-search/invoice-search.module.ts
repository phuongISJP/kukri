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

@NgModule( {
    declarations: [InvoiceSearchComponent],
    imports: [
        InvoiceSearchMobileDialogModule,
        DirectivesModule,
        FormsModule,
        TranslateModule,
        CommonModule,
        MatInputModule,
        DateRangePickerModule,
        ReactiveFormsModule,
    ],
    exports: [InvoiceSearchComponent],
} )
export class InvoiceSearchModule {
}
