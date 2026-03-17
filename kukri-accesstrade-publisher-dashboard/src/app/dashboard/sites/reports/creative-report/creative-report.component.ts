import { Component } from "@angular/core";
import { Store } from "@ngrx/store";
import { TranslateService } from "@ngx-translate/core";
import { ChartConfiguration } from "chart.js";
import { take } from "rxjs/operators";
import { ChartJsService } from "src/app/shared/services/common/chart-js.service";
import { setCreativeReport } from "src/app/store/actions/report.actions";
import { AppState } from "src/app/store/app.state";
import {
  selectCreativeReport,
  selectCreativeReportConditions,
} from "src/app/store/selectors/report.selectors";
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

@Component({
  templateUrl: "creative-report.component.html",
  styleUrls: ["./creative-report.component.scss"],
})
export class CreativeReportComponent extends DateBasedReportComponent {
  conditions: ConversionReportConditions;
  periodBase = periodBase;
  // Google charts table
  report: CreativeReport[];
  allReportData: CreativeReport[];
  tableData: CreativeReport[];

  // Chart.js chart
  chartMajorAxis: string;
  chartSeriesName: string;
  chartSeriesNames: string[];
  chartOptions: ChartConfiguration | null = null;
  tableOptions: any;
  barNumberOption: any = googleChartsBarChart.barNumberOption;
  isFullChartShown: boolean = false;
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
    private chartService: ChartJsService,
    private translate: TranslateService,
    private store: Store<AppState>,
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
    this.loadReportFromStoreOrFetch();
  }

  private loadReportFromStoreOrFetch() {
    const currentConditions = this.getConditionsKey();

    this.store
      .select(selectCreativeReport)
      .pipe(take(1))
      .subscribe((cachedReport) => {
        this.store
          .select(selectCreativeReportConditions)
          .pipe(take(1))
          .subscribe((cachedConditions) => {
            if (cachedReport && cachedConditions === currentConditions) {
              this.restoreFromCache(cachedReport);
            } else {
              this.showReport();
            }
          });
      });
  }

  private getConditionsKey(): string {
    return JSON.stringify({
      siteId: this.siteService.getCurrentSiteId(),
      fromDate: this.conditions.fromDate,
      toDate: this.conditions.toDate,
      selectedPeriodBase: this.conditions.selectedPeriodBase,
      selectedConversionStatus: this.conditions.selectedConversionStatus,
      selectedCampaignIds: this.conditions.selectedCampaignIds,
    });
  }

  private restoreFromCache(cachedReport: CreativeReport[]) {
    if (this.conditions.selectedPeriodBase == this.periodBase.conversionDate) {
      this.creativeReportTableColumnNames = creativeReportTableColumnNames;
      this.chartSeriesNames = creativeReportChartSeriesNames;
    } else {
      this.creativeReportTableColumnNames =
        creativeReportTableColumnNamesByConfirmationDate;
      this.chartSeriesNames = reportChartSeriesByConfirmationDate;
      this.chartSeriesName = reportColumnName[reportColumnName.conversions];
    }

    this.allReportData = cachedReport;
    this.setCreativeNamesForReport(this.allReportData);
    this.allItemsCount = this.allReportData.length;
    this.currentPage = 1;

    if (!this.allReportData || this.allReportData.length == 0) {
      this.report = [];
      this.tableOptions = null;
      return;
    }

    this.updatePaginatedReport();
    this.drawTable();
    this.drawBarChart();
  }

  initConditions() {
    let fromDate: string = this.momentService.getDateDaysBefore(
      defaultPeriodForDailyReport - 1,
    );
    let toDate: string = this.momentService.getDateToday();
    this.conditions = new CreativeReportConditions(fromDate, toDate);
  }

  onChartSeriesChanged(selectedChartSeriesName: string) {
    this.chartSeriesName = selectedChartSeriesName;
    this.drawBarChart();
  }

  showTop10Chart() {
    this.isFullChartShown = false;
    this.drawBarChart();
  }

  showTop15Chart() {
    this.isFullChartShown = true;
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
          this.allReportData = creativeReports || [];
          this.setCreativeNamesForReport(this.allReportData);
          this.allItemsCount = this.allReportData.length;
          this.currentPage = 1;
          this.saveConditions(localStorageName.creativeReport);

          // Save to NgRx store for caching
          this.store.dispatch(
            setCreativeReport({
              creativeReport: this.allReportData,
              conditions: this.getConditionsKey(),
            }),
          );

          if (!this.allReportData || this.allReportData.length == 0) {
            this.report = [];
            this.tableData = null;
            this.isFindingReport = false;
            return;
          }

          this.updatePaginatedReport();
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

  updatePaginatedReport() {
    const startIndex = (this.currentPage - 1) * this.currentPageSize;
    const endIndex = startIndex + this.currentPageSize;
    this.report = this.allReportData.slice(startIndex, endIndex);
  }

  drawTable() {
    this.tableOptions = this.googleChartsService.getCreativeTableOptions(
      this.report,
      this.creativeReportTableColumnNames,
    );
  }

  onPageChanged($event) {
    this.conditions.page = $event;
    this.currentPage = $event;
    this.updatePaginatedReport();
  }

  onPageSizeChanged($event: number) {
    this.currentPageSize = $event;
    this.currentPage = 1;
    this.conditions.page = 1;
    this.updatePaginatedReport();
  }

  drawBarChart() {
    let isColumnPercentageType: boolean =
      reportColumnType.percentage.indexOf(this.chartSeriesName) >= 0;

    let maxBarNumber = Math.min(
      googleChartsBarChart.defaultBarNumber,
      this.allReportData.length,
    );
    if (this.isFullChartShown) {
      maxBarNumber = Math.min(
        googleChartsBarChart.top15BarNumber,
        this.allReportData.length,
      );
    }
    this.allReportData.forEach((creative) => {
      creative.creativeDisplayedName =
        creative.creativeName.length > this.maxCharsCanBeDisplayed
          ? creative.creativeName.substring(
              0,
              this.numberOfCharsToBeDisplayed,
            ) + "..."
          : creative.creativeName;
    });

    this.chartOptions = this.createChartOptions(
      this.allReportData,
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
      this.allReportData,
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
  ): ChartConfiguration {
    const chartSeries = this.convertToChartSeries(
      report,
      chartMajorAxis,
      chartSeriesName,
      isColumnPercentageType,
      maxBarNumber,
    );
    const isPercentage = this.isPercentageMetric(chartSeriesName);
    return this.chartService.createChartOptions({
      title: undefined,
      xAxisType: "category",
      yAxisTitle: chartMajorAxis,
      showYAxisTitle: false,
      formatLargeNumbers: !isPercentage,
      data: [
        {
          name: chartSeriesName,
          type: "bar",
          data: chartSeries,
          lineWidth: 1,
          marker: {
            enabled: false,
          },
        },
      ],
    });
  }

  // Percentage metrics that need values multiplied by 100 for display
  private readonly PERCENTAGE_METRICS = [
    "conversionRate",
    "clickThroughRate",
  ];

  private isPercentageMetric(metricName: string): boolean {
    if (!metricName) return false;
    return this.PERCENTAGE_METRICS.includes(metricName);
  }

  private convertToChartSeries(
    report: CreativeReport[],
    chartMajorAxis: string,
    chartSeriesName: string,
    isColumnPercentageType: boolean,
    maxBarNumber: number,
  ): Array<[string, number]> {
    const isPercentage = this.isPercentageMetric(chartSeriesName);
    let data: [string, number][] = report.map((item) => {
      let categoryValue =
        item[chartMajorAxis] || item.creativeName || "Unknown";

      let value: number =
        isColumnPercentageType && item[chartSeriesName] > 1
          ? 1
          : Number(item[chartSeriesName]) || 0;

      // Multiply by 100 for percentage metrics
      if (isPercentage) {
        value = value * 100;
      }

      return [categoryValue, value];
    });

    data.sort((a, b) => b[1] - a[1]);

    return data.slice(0, maxBarNumber);
  }

  private detectPredefinedPeriod(
    fromDate: string,
    toDate: string,
  ): string | null {
    const ranges = this.dateRangePickerService.getDateRanges();

    for (const periodName of Object.keys(ranges)) {
      const [rangeMomentFrom, rangeMomentTo] = ranges[periodName];
      const rangeFromFormatted = this.momentService.formatDate(rangeMomentFrom);
      const rangeToFormatted = this.momentService.formatDate(rangeMomentTo);

      if (rangeFromFormatted === fromDate && rangeToFormatted === toDate) {
        return periodName;
      }
    }

    return null;
  }

  getSelectedPeriodText(): string {
    if (this.conditions.fromDate && this.conditions.toDate) {
      const predefinedPeriod = this.detectPredefinedPeriod(
        this.conditions.fromDate,
        this.conditions.toDate,
      );
      if (predefinedPeriod) {
        return this.localizationService.translate(predefinedPeriod);
      }

      const fromDate = this.momentService.formatDate(
        this.momentService.getMomentDate(this.conditions.fromDate),
        "MMM DD, YYYY",
      );
      const toDate = this.momentService.formatDate(
        this.momentService.getMomentDate(this.conditions.toDate),
        "MMM DD, YYYY",
      );
      return `${fromDate} - ${toDate}`;
    }

    return this.localizationService.translate("Custom Period");
  }
}
