import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Ng2GoogleChartsModule } from "ng2-google-charts";
import { DailyCreativeReportComponent } from "./daily-creative-report.component";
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
import { ConversionReportSearchModule } from "src/app/shared/modules/conversion-report-search.module";
import { DownloadMenuModule } from "src/app/shared/components/download-menu/download-menu.module";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { NgbDropdownModule } from "@ng-bootstrap/ng-bootstrap";
import { HighchartsChartModule } from "highcharts-angular";

@NgModule({
  imports: [
    BaseModule,
    FormsModule,
    Ng2GoogleChartsModule,
    SingleAutocompleteModule,
    DateRangePickerModule,
    SingleSelectorModule,
    DirectivesModule,
    NgxLoadingModule,
    CommonModule,
    DateRangePickerDirective,
    CustomDateRangePickerDirective,
    ConversionReportSearchModule,
    CustomPaginationModule,
    PipesModule,
    DownloadMenuModule,
    MatProgressSpinnerModule,
    NgbDropdownModule,
    HighchartsChartModule,
  ],
  declarations: [DailyCreativeReportComponent],
  exports: [DailyCreativeReportComponent],
})
export class DailyCreativeReportModule {}
