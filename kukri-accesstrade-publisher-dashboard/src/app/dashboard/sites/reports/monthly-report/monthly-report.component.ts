import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { ChartConfiguration } from "chart.js";
import {
  BaseReport,
  CampaignService,
  ChartJsService,
  columnNameForChangeTitle,
  comparisonOptions,
  ConversionReportConditions,
  conversionStatus,
  CountryService,
  CreativeService,
  DateRangePickerService,
  exportFileLocalizationNames,
  FileService,
  GoogleChartsService,
  Item,
  ItemGroup,
  LocalizationService,
  localStorageName,
  MomentService,
  MonthlyReport,
  monthlyReportChartSeriesNames,
  MonthlyReportConditions,
  MonthlyReports,
  monthlyReportTableColumnNames,
  monthlyReportTableColumnNamesByConfirmationDate,
  periodBase,
  PublisherAccountService,
  reportChartSeriesByConfirmationDate,
  reportColumnName,
  ReportService,
  SiteService,
} from "../../../../shared";
import { MonthBasedReportComponent } from "../month-based-report.component";

@Component({
  templateUrl: "monthly-report.component.html",
  styleUrls: ["./monthly-report.component.scss"],
})
export class MonthlyReportComponent extends MonthBasedReportComponent {
  conditions: ConversionReportConditions;
  periodBase = periodBase;
  isDisplaySearchResult: boolean;

  // Google charts table
  report: MonthlyReport[];
  comparisonReport: MonthlyReport[];
  changeAmount: BaseReport[] = [];
  changeRate: BaseReport[] = [];
  bothReportAndComparedReport: MonthlyReport[];
  reportForDownloading: any[];

  tableData: MonthlyReport[];
  comparisonTableRows: {
    type: "report" | "comparison";
    data: MonthlyReport;
    groupIndex: number;
  }[] = [];
  currentPageSize: number = this.tablePageSizes[0];
  currentPage: number = 1;
  allItemsCount: number;

  // Google charts chart
  chartMajorAxis: string;
  chartSeriesName: string;
  chartSeriesNames: string[];
  comparisonChartSeriesName: string;
  chartOptions: ChartConfiguration | null = null;
  currentTablePageSize: number;
  exportFileLocalizationNames = exportFileLocalizationNames;
  monthlyReportTableColumnNames: string[] = [];
  constructor(
    creativeService: CreativeService,
    siteService: SiteService,
    campaignService: CampaignService,
    dateRangePickerService: DateRangePickerService,
    momentService: MomentService,
    private chartService: ChartJsService,
    private translateService: TranslateService,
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

    this.chartMajorAxis = reportColumnName[reportColumnName.month];
    this.chartSeriesName = reportColumnName[reportColumnName.conversions];
    this.comparisonChartSeriesName = reportColumnName[reportColumnName.clicks];
    this.dateTypeForSelector = [
      new ItemGroup(periodBase.conversionDate),
      new ItemGroup(periodBase.confirmationDate),
    ];
    this.selectedConversionStatus = new Item(conversionStatus.all);
    this.selectedDateType = new Item(periodBase.conversionDate);
  }

  ngOnInit() {
    this.initConditions();
    this.loadConditions(localStorageName.monthlyReport);
    this.initMonthRangePicker(
      this.conditions.fromMonth,
      this.conditions.toMonth,
    );
    this.initComparisonMonthRangePicker(
      this.conditions.compareFromMonth,
      this.conditions.compareToMonth,
    );
    this.loadCampaigns();
    this.loadZoneId();
    this.initConversionStatus();
    this.updateReportTableAndChartOnLanguageChange();

    this.showReport();
  }

  initConditions() {
    let fromDate: string = this.momentService.getMonthMonthsBefore(12);
    let toDate: string = this.momentService.getMonthMonthsBefore(1);
    this.conditions = new MonthlyReportConditions(fromDate, toDate);
  }

  onComparisonChartSeriesChanged(selectedChartComparisonSeriesName: string) {
    if (selectedChartComparisonSeriesName === this.chartSeriesName) {
      this.chartSeriesName = this.comparisonChartSeriesName;
    }
    this.comparisonChartSeriesName = selectedChartComparisonSeriesName;
    this.drawChart();
  }

  onChartSeriesChanged(selectedChartSeriesName: string) {
    if (selectedChartSeriesName === this.comparisonChartSeriesName) {
      this.comparisonChartSeriesName = this.chartSeriesName;
    }
    this.chartSeriesName = selectedChartSeriesName;
    this.drawChart();
  }

  showReport() {
    this.isFindingReport = true;
    this.isDisplaySearchResult = true;
    if (
      this.conditions.selectedPeriodBase == this.periodBase.confirmationDate
    ) {
      this.monthlyReportTableColumnNames =
        monthlyReportTableColumnNamesByConfirmationDate;
      this.chartSeriesNames = reportChartSeriesByConfirmationDate;
      this.chartSeriesName = reportColumnName[reportColumnName.conversions];
      this.comparisonChartSeriesName =
        reportColumnName[reportColumnName.reward];
    } else {
      this.monthlyReportTableColumnNames = monthlyReportTableColumnNames;
      this.chartSeriesNames = monthlyReportChartSeriesNames;
    }
    this.reportService
      .getMonthlyReport(
        this.siteService.getCurrentSiteId(),
        this.conditions,
        this.conditions.isMonthRangeComparison,
        this.zoneId,
      )
      .subscribe(
        (monthlyReports: MonthlyReports) => {
          this.report = monthlyReports.report;
          this.saveConditions(localStorageName.monthlyReport);
          if (!this.report || this.report.length == 0) {
            this.isFindingReport = false;
            return;
          }

          this.isInMonthRangeComparison =
            Object.keys(monthlyReports.comparisonReport).length > 0
              ? this.conditions.isMonthRangeComparison
              : false;
          if (this.isInMonthRangeComparison) {
            this.comparisonReport = monthlyReports.comparisonReport;
            this.changeAmount = monthlyReports.changeAmount;
            this.changeRate = monthlyReports.changeRate;
            this.bothReportAndComparedReport =
              this.googleChartsService.createComparisonReportDataTable(
                this.report,
                this.comparisonReport,
                this.changeAmount,
                this.changeRate,
                columnNameForChangeTitle.month,
              );
            this.reportForDownloading =
              this.googleChartsService.createComparisonReportForDownloadingFromDataTable(
                this.bothReportAndComparedReport.slice(),
              );
          } else {
            this.reportForDownloading = this.comparisonReport =
              monthlyReports.report;
          }

          this.drawTable();
          this.drawChart();
          this.isFindingReport = false;
        },
        (error) => {
          this.isFailed = true;
          this.isFindingReport = false;
        },
      );
  }

  drawTable() {
    const report = this.report ?? [];

    const offset = (this.currentPage - 1) * this.currentPageSize;
    if (this.isInMonthRangeComparison) {
      const comparisonReport = this.comparisonReport ?? [];
      const maxLen = Math.max(report.length, comparisonReport.length);
      const allGroups: {
        type: "report" | "comparison";
        data: MonthlyReport;
        groupIndex: number;
      }[] = [];
      for (let i = 0; i < maxLen; i++) {
        if (report[i]) {
          allGroups.push({ type: "report", data: report[i], groupIndex: i });
        }
        if (comparisonReport[i]) {
          allGroups.push({
            type: "comparison",
            data: comparisonReport[i],
            groupIndex: i,
          });
        }
      }
      this.comparisonTableRows = allGroups.slice(
        offset,
        offset + this.currentPageSize,
      );
      this.allItemsCount = allGroups.length;
      this.tableData = [];
    } else {
      this.tableData = report.slice(offset, offset + this.currentPageSize);
      this.allItemsCount = report.length;
      this.comparisonTableRows = [];
    }
  }

  onPageChanged($event) {
    this.conditions.page = $event;
    this.currentPage = $event;
    this.drawTable();
  }

  onPageSizeChanged($event: number) {
    this.currentPageSize = $event;
    this.currentPage = 1;
    this.conditions.page = 1;
    this.drawTable();
  }

  drawChart() {
    if (!this.report || this.report.length === 0) {
      return;
    }

    if (this.isInMonthRangeComparison) {
      this.drawComparisonChart();
    } else {
      this.drawTimeSeriesChart();
    }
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

  private drawComparisonChart() {
    // When comparing periods, use the SAME metric for both periods
    const isPercentage = this.isPercentageMetric(this.chartSeriesName);
    const multiplier = isPercentage ? 100 : 1;

    const data = this.report.map((item) => {
      const value = Number(item[this.chartSeriesName as keyof MonthlyReport]) || 0;
      return [
        new Date(item.month).getTime(),
        value * multiplier,
      ] as [number, number];
    });
    const compareData = this.comparisonReport?.map((item) => {
      const value = Number(item[this.chartSeriesName as keyof MonthlyReport]) || 0;
      return [
        new Date(item.month).getTime(),
        value * multiplier,
      ] as [number, number];
    });

    // Create series names with only period labels (without metric name)
    const periodLabel = this.getSelectedPeriodText();
    const comparisonLabel = this.getSelectedComparisonText();

    this.chartOptions = this.chartService.createDateRangeComparisonChart({
      data: data,
      dataCompare: compareData,
      series1Name: periodLabel,
      series2Name: comparisonLabel,
      chartType: "line",
      xformat: this.momentService.longMonthFormat,
      formatLargeNumbers: !isPercentage,
    });
  }

  private drawTimeSeriesChart() {
    const isPercentage1 = this.isPercentageMetric(this.chartSeriesName);
    const isPercentage2 = this.isPercentageMetric(this.comparisonChartSeriesName);
    const multiplier1 = isPercentage1 ? 100 : 1;
    const multiplier2 = isPercentage2 ? 100 : 1;

    const data = this.report.map((item) => {
      const value = Number(item[this.chartSeriesName as keyof MonthlyReport]) || 0;
      return [
        new Date(item.month).getTime(),
        value * multiplier1,
      ] as [number, number];
    });

    const comparisonData = this.report.map((item) => {
      const value = Number(item[this.comparisonChartSeriesName as keyof MonthlyReport]) || 0;
      return [
        new Date(item.month).getTime(),
        value * multiplier2,
      ] as [number, number];
    });

    const series = [
      {
        seriesData: data,
        seriesName: this.localizationService.translate(this.chartSeriesName),
      },
      {
        seriesData: comparisonData,
        seriesName: this.localizationService.translate(
          this.comparisonChartSeriesName,
        ),
      },
    ];

    // Disable formatLargeNumbers if either metric is percentage
    const shouldFormatLargeNumbers = !isPercentage1 && !isPercentage2;

    this.chartOptions = this.chartService.createChartOptions({
      title: undefined,
      xAxisType: "datetime",
      yAxisTitle: undefined,
      showYAxisTitle: false,
      showLegend: true,
      xAxisLabels: {
        format: this.momentService.longMonthFormat,
      },
      formatLargeNumbers: shouldFormatLargeNumbers,
      data: series.map((s) => ({
        name: s.seriesName,
        type: "line",
        data: s.seriesData,
        lineWidth: 2,
        marker: {
          enabled: true,
          radius: 6,
          lineColor: "#FFFFFF",
          lineWidth: 1,
        },
      })),
    });
  }

  updateReportTableAndChartOnLanguageChange() {
    this.translateService.onLangChange.subscribe(() => {
      if (this.report && this.report.length > 0) {
        if (this.isInMonthRangeComparison) {
          this.bothReportAndComparedReport =
            this.googleChartsService.createComparisonReportDataTable(
              this.report,
              this.comparisonReport,
              this.changeAmount,
              this.changeRate,
              columnNameForChangeTitle.month,
            );
          this.reportForDownloading =
            this.googleChartsService.createComparisonReportForDownloadingFromDataTable(
              this.bothReportAndComparedReport.slice(),
            );
        }
        this.drawTable();
        this.drawChart();
      }
    });
  }

  onDateTypeChanged(selectedDateType: Item) {
    this.selectedDateType = selectedDateType;
    this.conditions.selectedPeriodBase = selectedDateType.name;
    this.changeConversionStatusSelector();
  }

  changePendingStatusToAll() {
    if (this.conditions.selectedConversionStatus == conversionStatus.pending) {
      this.conditions.selectedConversionStatus = conversionStatus.all;
      this.selectedConversionStatus = new Item(conversionStatus.all);
    }
  }

  onStatusChanged(selectedStatus: Item) {
    this.selectedConversionStatus = selectedStatus;
    this.conditions.selectedConversionStatus = selectedStatus.name;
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

  onUpdateConditions(conditions: ConversionReportConditions) {
    const oldSelectedPeriodBase = this.conditions.selectedPeriodBase;
    this.conditions = conditions;
    if (oldSelectedPeriodBase !== this.conditions.selectedPeriodBase) {
      this.resetConversionStatusSelector();
    }
    this.changeConversionStatusSelector();
  }

  private resetConversionStatusSelector() {
    if (this.conditions.selectedPeriodBase == periodBase.paidDate) {
      this.conditions.selectedConversionStatus = null;
      this.selectedConversionStatus = null;
    } else {
      this.conditions.selectedConversionStatus = this.conversionStatus.all;
      this.selectedConversionStatus = new Item(this.conversionStatus.all);
    }
  }

  private detectPredefinedMonthPeriod(
    fromMonth: string,
    toMonth: string,
  ): string | null {
    const ranges = this.dateRangePickerService.reportRanges;

    for (const periodName of Object.keys(ranges)) {
      const [rangeMomentFrom, rangeMomentTo] = ranges[periodName];
      const rangeFromFormatted =
        this.momentService.formatMonth(rangeMomentFrom);
      const rangeToFormatted = this.momentService.formatMonth(rangeMomentTo);

      if (rangeFromFormatted === fromMonth && rangeToFormatted === toMonth) {
        return periodName;
      }
    }

    return null;
  }

  getSelectedPeriodText(): string {
    if (this.conditions.fromMonth && this.conditions.toMonth) {
      const predefinedPeriod = this.detectPredefinedMonthPeriod(
        this.conditions.fromMonth,
        this.conditions.toMonth,
      );

      if (predefinedPeriod) {
        return this.localizationService.translate(predefinedPeriod);
      }

      const fromMonth = this.momentService.formatMonth(
        this.momentService.getMomentDate(this.conditions.fromMonth),
        "MMM YYYY",
      );
      const toMonth = this.momentService.formatMonth(
        this.momentService.getMomentDate(this.conditions.toMonth),
        "MMM YYYY",
      );
      return `${fromMonth} - ${toMonth}`;
    }

    return this.localizationService.translate("Custom Period");
  }

  onDownloadButtonClick(event: Event): void {
    event.preventDefault();
    event.stopPropagation();

    this.exportTableToCSV(
      this.reportForDownloading,
      monthlyReportTableColumnNames,
      this.conditions.fromMonth,
      this.conditions.toMonth,
      exportFileLocalizationNames.monthlyReport,
    );
  }

  getSelectedComparisonText(): string {
    if (!this.conditions.comparisonPeriodOption) {
      return "";
    }

    const selectedOption = comparisonOptions.find(
      (option) => option.value === this.conditions.comparisonPeriodOption,
    );

    return selectedOption
      ? this.localizationService.translate(selectedOption.labelKey)
      : "";
  }
}
