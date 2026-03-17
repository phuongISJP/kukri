import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { MatInputModule } from "@angular/material/input";
import { MatMenuModule } from "@angular/material/menu";

import { TranslateModule } from "@ngx-translate/core";
import { NgbDropdownModule } from "@ng-bootstrap/ng-bootstrap";

import { SearchCheckboxModule } from "./search-checkbox.module";
import { LoaderModule } from "./loader.module";
import { DirectivesModule } from "./directives.module";
import { ReportSearchFiltersComponent } from "../components";
import { ItemTagsModule } from "./item-tags.module";
import { SearchRadioModule } from "./search-radio.module";
import { SearchPeriodModule } from "./search-period.module";
import { ReportSearchFiltersMobileDialogModule } from "./report-search-filters-mobile-dialog.module";
import { MatFormFieldModule } from "@angular/material/form-field";
import {CustomDateRangePickerDirective, DateRangePickerDirective} from "../directives/daterangepicker";
import { ConversionDateRangePicker } from "../directives/daterangepicker/conversion-daterangepicker.directive";

@NgModule({
  declarations: [ReportSearchFiltersComponent],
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
        ReportSearchFiltersMobileDialogModule,
        DateRangePickerDirective,
        ConversionDateRangePicker,
        CustomDateRangePickerDirective,
    ],
  exports: [ReportSearchFiltersComponent],
})
export class ReportSearchFiltersModule {}
