import { Component } from "@angular/core";
import { ChartConfiguration } from "chart.js";
import {
  BaseReport,
  CampaignService,
  ChartJsService,
  columnNameForChangeTitle,
  comparisonOptions,
  ConversionReportConditions,
  CountryService,
  CreativeService,
  CustomReport,
  customReportChartSeriesNames,
  CustomReports,
  customReportTableColumnNames,
  customReportTableColumnNamesByConfirmationDate,
  DateRangePickerService,
  defaultPeriodForDailyReport,
  exportFileLocalizationNames,
  FileService,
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
  ReportService,
  SiteService,
} from "../../../../shared";
import { DateBasedReportComponent } from "../date-based-report.component";

@Component({
  templateUrl: "custom-report.component.html",
  styleUrls: ["./custom-report.component.scss"],
})
export class CustomReportComponent extends DateBasedReportComponent {
  conditions: ConversionReportConditions;
  periodBase = periodBase;
  isDisplaySearchResult: boolean;

  // Google charts table
  report: CustomReport[];
  bothReportAndComparedReport: CustomReport[];
  changeAmount: BaseReport[] = [];
  changeRate: BaseReport[] = [];
  reportForDownloading: any[];
  comparisonReport: CustomReport[];
  tableOptions: GoogleTableOptions;

  tableData: CustomReport[];
  currentPageSize: number = this.tablePageSizes[0];
  currentPage: number = 1;
  allItemsCount: number;

  comparisonTableRows: {
    type: "report" | "comparison";
    data: CustomReport;
    groupIndex: number;
  }[] = [];

  // Google charts chart
  chartMajorAxis: string;
  chartSeriesName: string;
  chartSeriesNames: string[];
  comparisonChartSeriesName: string;
  chartOptions: ChartConfiguration | null = null;
  currentTablePageSize: number;
  customReportTableColumnNames: string[] = [];
  exportFileLocalizationNames = exportFileLocalizationNames;
  constructor(
    creativeService: CreativeService,
    siteService: SiteService,
    campaignService: CampaignService,
    dateRangePickerService: DateRangePickerService,
    momentService: MomentService,
    private chartService: ChartJsService,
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

    this.chartMajorAxis = reportColumnName[reportColumnName.date];
    this.chartSeriesName = reportColumnName[reportColumnName.conversions];
    this.comparisonChartSeriesName = reportColumnName[reportColumnName.clicks];
    this.dateTypeForSelector = [
      new ItemGroup(periodBase.conversionDate),
      new ItemGroup(periodBase.confirmationDate),
    ];
    this.selectedDateType = new Item(periodBase.conversionDate);
    this.selectedConversionStatus = new Item(this.conversionStatus.all);
  }

  ngOnInit() {
    this.initConditions();
    this.loadConditions(localStorageName.customReport);
    this.initDateRangePicker(this.conditions.fromDate, this.conditions.toDate);
    this.initComparisonDateRangePicker(
      this.conditions.compareFromDate,
      this.conditions.compareToDate,
    );
    this.loadCampaigns();
    this.loadZoneId();
    this.initConversionStatus();
    this.showReport();
  }

  initConditions() {
    let fromDate: string = this.momentService.getDateDaysBefore(
      defaultPeriodForDailyReport - 1,
    );
    let toDate: string = this.momentService.getDateToday();
    this.conditions = new ConversionReportConditions();
    this.conditions.fromDate = fromDate;
    this.conditions.toDate = toDate;
    this.conditions.selectedPeriodBase = periodBase.conversionDate;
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
    if (this.conditions.selectedPeriodBase == this.periodBase.conversionDate) {
      this.customReportTableColumnNames = customReportTableColumnNames;
      this.chartSeriesNames = customReportChartSeriesNames;
    } else {
      this.customReportTableColumnNames =
        customReportTableColumnNamesByConfirmationDate;
      this.chartSeriesNames = reportChartSeriesByConfirmationDate;
      this.chartSeriesName = reportColumnName[reportColumnName.conversions];
      this.comparisonChartSeriesName =
        reportColumnName[reportColumnName.reward];
    }

    this.reportService
      .getCustomReport(
        this.siteService.getCurrentSiteId(),
        this.conditions,
        this.conditions.isDateRangeComparison,
        this.zoneId,
      )
      .subscribe(
        (customReports: CustomReports) => {
          this.report = customReports.report;
          this.saveConditions(localStorageName.customReport);
          if (!this.report || this.report.length == 0) {
            this.isFindingReport = false;
            return;
          }

          this.isInDateRangeComparison =
            Object.keys(customReports.comparisonReport).length > 0
              ? this.conditions.isDateRangeComparison
              : false;

          if (this.isInDateRangeComparison) {
            this.comparisonReport = customReports.comparisonReport;
            this.changeAmount = customReports.changeAmount;
            this.changeRate = customReports.changeRate;
            this.bothReportAndComparedReport =
              this.googleChartsService.createComparisonReportDataTable(
                this.report,
                this.comparisonReport,
                this.changeAmount,
                this.changeRate,
                columnNameForChangeTitle.date,
              );
            this.reportForDownloading =
              this.googleChartsService.createComparisonReportForDownloadingFromDataTable(
                this.bothReportAndComparedReport.slice(),
              );
            this.comparisonChartSeriesName =
              reportColumnName[reportColumnName.conversions];
          } else {
            this.reportForDownloading = this.comparisonReport =
              customReports.report;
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

  // drawTable() {
  //   const report = this.report ?? [];
  //   const comparisonReport = this.comparisonReport ?? [];

  //   const offset = (this.currentPage - 1) * this.currentPageSize;
  //   if (this.isInDateRangeComparison) {
  //     const bothReport = [...report, ...comparisonReport];
  //     this.tableData = bothReport.slice(offset, offset + this.currentPageSize);
  //     this.allItemsCount = bothReport.length;
  //   } else {
  //     this.tableData = report.slice(offset, offset + this.currentPageSize);
  //     this.allItemsCount = report.length;
  //   }
  // }
  drawTable() {
    const report = this.report ?? [];

    const offset = (this.currentPage - 1) * this.currentPageSize;
    if (this.isInDateRangeComparison) {
      const comparisonReport = this.comparisonReport ?? [];
      const maxLen = Math.max(report.length, comparisonReport.length);
      const allGroups: {
        type: "report" | "comparison";
        data: CustomReport;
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

    if (this.isInDateRangeComparison) {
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
      const value = Number(item[this.chartSeriesName as keyof CustomReport]) || 0;
      return [
        new Date(item.date).getTime(),
        value * multiplier,
      ] as [number, number];
    });
    const compareData = this.comparisonReport?.map((item) => {
      const value = Number(item[this.chartSeriesName as keyof CustomReport]) || 0;
      return [
        new Date(item.date).getTime(),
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
      formatLargeNumbers: !isPercentage,
      xformat: this.momentService.mediumDateFormat,
    });
  }

  private drawTimeSeriesChart() {
    const isPercentage1 = this.isPercentageMetric(this.chartSeriesName);
    const isPercentage2 = this.isPercentageMetric(this.comparisonChartSeriesName);

    const data = this.report.map((item) => {
      const value = Number(item[this.chartSeriesName as keyof CustomReport]) || 0;
      return [
        new Date(item.date).getTime(),
        isPercentage1 ? value * 100 : value,
      ] as [number, number];
    });

    const comparisonData = this.report.map((item) => {
      const value = Number(item[this.comparisonChartSeriesName as keyof CustomReport]) || 0;
      return [
        new Date(item.date).getTime(),
        isPercentage2 ? value * 100 : value,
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
        format: this.momentService.mediumDateFormat,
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

  onUpdateConditions(conditions: ConversionReportConditions) {
    const oldSelectedCampaignId = this.conditions.selectedCampaignId;
    const oldSelectedPeriodBase = this.conditions.selectedPeriodBase;
    this.conditions = conditions;
    if (oldSelectedPeriodBase !== this.conditions.selectedPeriodBase) {
      this.resetConversionStatusSelector();
    }

    if (
      oldSelectedCampaignId !== this.conditions.selectedCampaignId &&
      this.conditions.selectedCampaignId
    ) {
      const selectedCampaign = this.campaignsForSelector.find(
        (c) => c.value.toString() === this.conditions.selectedCampaignId,
      );
      if (selectedCampaign) {
        this.loadCreatives(selectedCampaign);
      }
    }
    this.changeConversionStatusSelector();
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

  onDownloadButtonClick(event: Event): void {
    event.preventDefault();
    event.stopPropagation();

    this.exportTableToCSV(
      this.reportForDownloading,
      customReportTableColumnNames,
      this.conditions.fromDate,
      this.conditions.toDate,
      exportFileLocalizationNames.customReport,
    );
  }
}
