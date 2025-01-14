import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule, MatInputModule } from '@angular/material';

import { TranslateModule } from '@ngx-translate/core';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

import { ConversionReportSearchMobileDialogComponent } from '../components';
import { SearchCheckboxMobileDialogModule } from './search-checkbox-mobile-dialog.module';
import { SearchRadioMobileDialogModule } from './search-radio-mobile-dialog.module';
import { SearchPeriodMobileModule } from './search-period-mobile.module';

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
    SearchPeriodMobileModule,
  ],
  exports: [ ConversionReportSearchMobileDialogComponent ],
  entryComponents: [ ConversionReportSearchMobileDialogComponent ],
})
export class ConversionReportSearchMobileDialogModule {
}
