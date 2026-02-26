import { Component } from "@angular/core";
import {
  CampaignService,
  ConversionReportConditions,
  CountryService,
  CreativeReport,
  creativeReportChartSeriesNames,
  CreativeReportConditions,
  creativeReportTableColumnNames,
  creativeReportTableColumnNamesByConfirmationDate,
  CreativeService,
  DateRangePickerService,
  defaultPeriodForDailyReport,
  exportFileLocalizationNames,
  FileService,
  googleChartsBarChart,
  GoogleChartsService,
  GoogleTableOptions,
  Item,
  ItemGroup,
  LocalizationService,
  localStorageName,
  MomentService,
  periodBase,
  PublisherAccountService,
  reportChartSeriesByConfirmationDate,
  reportColumnName,
  reportColumnType,
  ReportService,
  SiteService,
} from "../../../../shared";
import { DateBasedReportComponent } from "../date-based-report.component";
import { TranslateService } from "@ngx-translate/core";
import { HighChartService } from "src/app/shared/services/common/high-charts.service";
import * as Highcharts from "highcharts";

@Component({
  templateUrl: "creative-report.component.html",
  styleUrls: ["./creative-report.component.scss"],
})
export class CreativeReportComponent extends DateBasedReportComponent {
  Highcharts: typeof Highcharts = Highcharts;

  conditions: ConversionReportConditions;
  periodBase = periodBase;
  // Google charts table
  report: CreativeReport[];
  tableData: CreativeReport[];

  // Google charts chart
  chartMajorAxis: string;
  chartSeriesName: string;
  chartSeriesNames: string[];
  chartOptions: Highcharts.Options | null = null;
  barNumberOption: any = googleChartsBarChart.barNumberOption;
  showTop15: boolean = false;
  currentPageSize: number = this.tablePageSizes[0];
  currentPage: number = 1;
  allItemsCount: number;

  exportFileLocalizationNames = exportFileLocalizationNames;
  creativeReportTableColumnNames: string[] = [];
  numberOfCharsToBeDisplayed: number = 17;
  maxCharsCanBeDisplayed: number = 20;
  constructor(
    dateRangePickerService: DateRangePickerService,
    momentService: MomentService,
    creativeService: CreativeService,
    siteService: SiteService,
    campaignService: CampaignService,
    private chartService: HighChartService,
    private translate: TranslateService,
    protected googleChartsService: GoogleChartsService,
    protected reportService: ReportService,
    protected localizationService: LocalizationService,
    protected fileService: FileService,
    protected countryService: CountryService,
    protected publisherAccountService: PublisherAccountService,
  ) {
    super(
      creativeService,
      siteService,
      campaignService,
      dateRangePickerService,
      momentService,
      googleChartsService,
      reportService,
      localizationService,
      fileService,
      countryService,
      publisherAccountService,
    );

    this.chartMajorAxis =
      reportColumnName[reportColumnName.creativeDisplayedName];
    this.chartSeriesName = reportColumnName[reportColumnName.conversions];
    this.dateTypeForSelector = [
      new ItemGroup(periodBase.conversionDate),
      new ItemGroup(periodBase.confirmationDate),
    ];
    this.selectedDateType = new Item(periodBase.conversionDate);
    this.selectedConversionStatus = new Item(this.conversionStatus.all);
  }

  ngOnInit() {
    this.initConditions();
    this.loadConditions(localStorageName.creativeReport);
    this.initDateRangePicker(this.conditions.fromDate, this.conditions.toDate);
    this.loadCampaigns();
    this.updateReportTableAndChartOnLanguageChange();
    this.loadZoneId();
    this.initConversionStatus();
  }

  initConditions() {
    let fromDate: string = this.momentService.getDateDaysBefore(
      defaultPeriodForDailyReport,
    );
    let toDate: string = this.momentService.getDateToday();
    this.conditions = new CreativeReportConditions(fromDate, toDate);
  }

  onChartSeriesChanged(selectedChartSeriesName: string) {
    this.chartSeriesName = selectedChartSeriesName;
    this.drawBarChart();
  }

  showTop10Chart() {
    this.showTop15 = false;
    this.drawBarChart();
  }

  showTop15Chart() {
    this.showTop15 = true;
    this.drawBarChart();
  }

  showReport() {
    this.isFindingReport = true;
    if (this.conditions.selectedPeriodBase == this.periodBase.conversionDate) {
      this.creativeReportTableColumnNames = creativeReportTableColumnNames;
      this.chartSeriesNames = creativeReportChartSeriesNames;
    } else {
      this.creativeReportTableColumnNames =
        creativeReportTableColumnNamesByConfirmationDate;
      this.chartSeriesNames = reportChartSeriesByConfirmationDate;
      this.chartSeriesName = reportColumnName[reportColumnName.conversions];
    }
    this.reportService
      .getCreativeReport(
        this.siteService.getCurrentSiteId(),
        this.conditions,
        this.zoneId,
      )
      .subscribe(
        (creativeReports: CreativeReport[]) => {
          this.report = creativeReports;
          this.setCreativeNamesForReport(this.report);
          this.saveConditions(localStorageName.creativeReport);
          if (!this.report || this.report.length == 0) {
            this.tableData = null;
            this.isFindingReport = false;
            return;
          }
          this.allItemsCount = this.report.length;

          this.drawTable();
          this.drawBarChart();
          this.isFindingReport = false;
        },
        (error) => {
          this.isFailed = true;
          this.isFindingReport = false;
        },
      );
  }

  drawTable() {
    const offset = (this.currentPage - 1) * this.currentPageSize;
    const tableData = this.report.slice(offset, offset + this.currentPageSize);
    this.tableData = tableData;
  }

  onPageChanged($event) {
    this.currentPage = $event;
    this.drawTable();
  }

  onPageSizeChanged($event: number) {
    this.currentPageSize = $event;
    this.currentPage = 1;
    this.drawTable();
  }

  drawBarChart() {
    let isColumnPercentageType: boolean =
      reportColumnType.percentage.indexOf(this.chartSeriesName) >= 0;

    let maxBarNumber = Math.min(this.showTop15 ? 15 : 10, this.report.length);
    this.report.forEach((creative) => {
      creative.creativeDisplayedName =
        creative.creativeName.length > this.maxCharsCanBeDisplayed
          ? creative.creativeName.substring(
              0,
              this.numberOfCharsToBeDisplayed,
            ) + "..."
          : creative.creativeName;
    });

    this.chartOptions = this.createChartOptions(
      this.report,
      this.chartMajorAxis,
      this.chartSeriesName,
      isColumnPercentageType,
      maxBarNumber,
    );
  }

  private setCreativeNamesForReport(creativeReports: CreativeReport[]) {
    if (!creativeReports) {
      return;
    }

    for (let i = 0; i < creativeReports.length; i++) {
      if (
        !creativeReports[i].creativeName ||
        creativeReports[i].creativeName.length == 0
      ) {
        creativeReports[i].creativeName =
          creativeReports[i].creativeId.toString();
      }
    }
  }

  updateReportTableAndChartOnLanguageChange() {
    this.translate.onLangChange.subscribe(() => {
      if (this.tableData) {
        this.drawTable();
        this.drawBarChart();
      }
    });
  }

  changePendingStatusToAll() {
    if (
      this.conditions.selectedConversionStatus == this.conversionStatus.pending
    ) {
      this.conditions.selectedConversionStatus = this.conversionStatus.all;
      this.selectedConversionStatus = new Item(this.conversionStatus.all);
    }
  }

  onStatusChanged(selectedStatus: Item) {
    this.selectedConversionStatus = selectedStatus;
    this.conditions.selectedConversionStatus = selectedStatus.name;
  }

  onDateTypeChanged(selectedDateType: Item) {
    this.selectedDateType = selectedDateType;
    this.conditions.selectedPeriodBase = selectedDateType.name;
    this.changeConversionStatusSelector();
  }

  changeConversionStatusSelector() {
    if (this.conditions.selectedPeriodBase == periodBase.conversionDate) {
      this.changeConversionStatusSelectorForConversionDate();
    } else if (
      this.conditions.selectedPeriodBase == periodBase.confirmationDate
    ) {
      this.changeConversionStatusSelectorForConfirmationDate();
      this.changePendingStatusToAll();
    }
  }

  resetConversionStatusSelector() {
    if (this.conditions.selectedPeriodBase == periodBase.paidDate) {
      this.conditions.selectedConversionStatus = null;
      this.selectedConversionStatus = null;
    } else {
      this.conditions.selectedConversionStatus = this.conversionStatus.all;
      this.selectedConversionStatus = new Item(this.conversionStatus.all);
    }
  }

  onUpdateConditions(conditions: ConversionReportConditions) {
    const oldSelectedPeriodBase = this.conditions.selectedPeriodBase;
    this.conditions = conditions;
    if (oldSelectedPeriodBase !== this.conditions.selectedPeriodBase) {
      this.resetConversionStatusSelector();
    }
    this.changeConversionStatusSelector();
  }

  trackByCreativeReportId(
    _index: number,
    creativeReport: CreativeReport,
  ): string {
    return creativeReport.creativeId;
  }

  onDownloadButtonClick(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.exportTableToCSV(
      this.report,
      creativeReportTableColumnNames,
      this.conditions.fromDate,
      this.conditions.toDate,
      exportFileLocalizationNames.creativeReport,
    );
  }

  createChartOptions(
    report: CreativeReport[],
    chartMajorAxis: string,
    chartSeriesName: string,
    isColumnPercentageType: boolean,
    maxBarNumber: number,
  ) {
    const chartSeries = this.convertToChartSeries(
      report,
      chartMajorAxis,
      chartSeriesName,
      isColumnPercentageType,
      maxBarNumber,
    );
    return this.chartService.createChartOptions({
      title: undefined,
      xAxisType: "category",
      yAxisTitle: chartMajorAxis,
      showYAxisTitle: false,
      data: [
        {
          name: chartSeriesName,
          type: "column",
          data: chartSeries,
          lineWidth: 1,
          marker: {
            enabled: false,
          },
        },
      ],
    });
  }

  private convertToChartSeries(
    report: CreativeReport[],
    chartMajorAxis: string,
    chartSeriesName: string,
    isColumnPercentageType: boolean,
    maxBarNumber: number,
  ): Array<[string, number]> {
    // Convert data from CreativeReport to [category, value][]
    let data: [string, number][] = report.map((item) => {
      // Get value for X-axis (category)
      let categoryValue =
        item[chartMajorAxis] || item.creativeName || "Unknown";

      // Get value for Y-axis
      let value: number =
        isColumnPercentageType && item[chartSeriesName] > 1
          ? 1
          : Number(item[chartSeriesName]) || 0;

      return [categoryValue, value];
    });

    // Sort data in descending order by value
    data.sort((a, b) => b[1] - a[1]);

    // Limit the number of bars
    return data.slice(0, maxBarNumber);
  }
}
