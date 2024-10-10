import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule, MatInputModule } from '@angular/material';

import { TranslateModule } from '@ngx-translate/core';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

import { SearchCheckboxMobileDialogModule } from './search-checkbox-mobile-dialog.module';
import {
  ConversionReportSearchMobileDialogComponent
} from '../components/conversion-report-search-mobile-dialog/conversion-report-search-mobile-dialog.component';
import { SearchRadioMobileDialogModule } from './search-radio-mobile-dialog.module';
import { SearchPeriodModule } from './search-period.module';

@NgModule({
  declarations: [ ConversionReportSearchMobileDialogComponent ],
  imports: [
    CommonModule,
    TranslateModule.forRoot(),
    MatFormFieldModule,
    NgbDropdownModule,
    MatInputModule,
    ReactiveFormsModule,
    SearchCheckboxMobileDialogModule,
    SearchRadioMobileDialogModule,
    SearchPeriodModule,
  ],
  exports: [ ConversionReportSearchMobileDialogComponent ],
  entryComponents: [ ConversionReportSearchMobileDialogComponent ],
})
export class ConversionReportSearchMobileDialogModule {
}
