import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';

import { TranslateModule } from '@ngx-translate/core';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

import { SearchCheckboxModule } from './search-checkbox.module';
import { LoaderModule } from './loader.module';
import { DirectivesModule } from './directives.module';
import { ConversionReportSearchComponent } from '../components';
import { ItemTagsModule } from './item-tags.module';
import { SearchRadioModule } from './search-radio.module';
import { SearchPeriodModule } from './search-period.module';
import { ConversionReportSearchMobileDialogModule } from './conversion-report-search-mobile-dialog.module';
import { MatFormFieldModule } from "@angular/material/form-field";
import { DateRangePickerDirective } from '../directives/daterangepicker';
import {ConversionDateRangePicker} from "../directives/daterangepicker/conversion-daterangepicker.directive";

@NgModule({
  declarations: [ ConversionReportSearchComponent ],
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        SearchCheckboxModule,
        FormsModule,
        LoaderModule,
        MatFormFieldModule,
        MatInputModule,
        MatMenuModule,
        NgbDropdownModule,
        DirectivesModule,
        ItemTagsModule,
        SearchRadioModule,
        SearchPeriodModule,
        ConversionReportSearchMobileDialogModule,
        DateRangePickerDirective,
        ConversionDateRangePicker,
    ],
  exports: [ ConversionReportSearchComponent ]
})
export class ConversionReportSearchModule {
}
