import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Ng2GoogleChartsModule } from "ng2-google-charts";
import { SubIdReportComponent } from "./sub-id-report.component";
import {
  BaseModule,
  CustomPaginationModule,
  DateRangePickerModule,
  DirectivesModule,
  PipesModule,
  SingleAutocompleteModule,
  SingleSelectorModule,
} from "../../../../shared/modules";
import { NgxLoadingModule } from "ngx-loading";
import { CommonModule } from "@angular/common";
import {
  CustomDateRangePickerDirective,
  DateRangePickerDirective,
} from "../../../../shared/directives/daterangepicker";
import { NgChartsModule } from "ng2-charts";
import { NgbDropdownModule } from "@ng-bootstrap/ng-bootstrap";
import { DownloadMenuModule } from "src/app/shared/components/download-menu/download-menu.module";
import { ReportSearchFiltersModule } from "src/app/shared/modules/report-search-filters.module";

@NgModule({
  imports: [
    BaseModule,
    FormsModule,
    Ng2GoogleChartsModule,
    SingleAutocompleteModule,
    SingleSelectorModule,
    DateRangePickerModule,
    DirectivesModule,
    NgxLoadingModule,
    CommonModule,
    DateRangePickerDirective,
    CustomDateRangePickerDirective,
    NgChartsModule,
    NgbDropdownModule,
    CustomPaginationModule,
    PipesModule,
    DownloadMenuModule,
    ReportSearchFiltersModule,
  ],
  declarations: [SubIdReportComponent],
})
export class SubIdReportModule {}
