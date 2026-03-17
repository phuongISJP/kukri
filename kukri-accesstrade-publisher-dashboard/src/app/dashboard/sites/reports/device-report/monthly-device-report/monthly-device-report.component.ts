import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { Chart, ChartConfiguration } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { ChartColorService } from "src/app/shared/services/common/chart-color.service";
import {
  CampaignService,
  ChartJsService,
  ConversionReportConditions,
  CountryService,
  CreativeService,
  DateRangePickerService,
  deviceReportDeviceTypes,
  exportFileLocalizationNames,
  FileService,
  GoogleChartsService,
  Item,
  ItemGroup,
  LocalizationService,
  localStorageName,
  MomentService,
  MonthlyDeviceReport,
  monthlyDeviceReportChartSeriesNames,
  MonthlyDeviceReportConditions,
  monthlyDeviceReportTableColumnNames,
  monthlyDeviceReportTableColumnNamesByConfirmationDate,
  periodBase,
  PublisherAccountService,
  reportChartSeriesByConfirmationDate,
  reportColumnName,
  ReportService,
  SiteService,
} from "../../../../../shared";
import { MonthBasedReportComponent } from "../../month-based-report.component";

@Component({
  templateUrl: "monthly-device-report.component.html",
  styleUrls: ["./monthly-device-report.component.scss"],
})
export class MonthlyDeviceReportComponent extends MonthBasedReportComponent {
  conditions: ConversionReportConditions;
  needToBeFlattenedReportPropertyName: string = "report";
  periodBase = periodBase;

  report: MonthlyDeviceReport[];

  chartMajorAxis: string;
  chartSeriesName: string;
  comparisonChartSeriesName: string;
  chartSeriesNames: string[];
  comparisonChartOptions: any;
  currentTablePageSize: number;
  monthlyDeviceReportTableColumnNames: string[] = [];
  exportFileLocalizationNames = exportFileLocalizationNames;

  tableData: MonthlyDeviceReport[];
  currentPageSize: number = this.tablePageSizes[0];
  currentPage: number = 1;
  allItemsCount: number;

  chartOptions: ChartConfiguration | null = null;

  // Mobile mode
  selectedMonthIndex: number | null = null;
  selectedMonthData: MonthlyDeviceReport | null = null;

  constructor(
    creativeService: CreativeService,
    siteService: SiteService,
    campaignService: CampaignService,
    dateRangePickerService: DateRangePickerService,
    momentService: MomentService,
    private chartService: ChartJsService,
    private chartColorService: ChartColorService,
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

    this.chartMajorAxis = reportColumnName[reportColumnName.month];
    this.chartSeriesName = reportColumnName[reportColumnName.impressions];
    this.comparisonChartSeriesName = reportColumnName[reportColumnName.clicks];
    this.dateTypeForSelector = [
      new ItemGroup(periodBase.conversionDate),
      new ItemGroup(periodBase.confirmationDate),
    ];
    this.selectedDateType = new Item(periodBase.conversionDate);
    this.selectedConversionStatus = new Item(this.conversionStatus.all);
  }

  ngOnInit() {
    Chart.register(ChartDataLabels);
    this.initConditions();
    this.loadConditions(localStorageName.monthlyDeviceReport);
    this.initMonthRangePicker(
      this.conditions.fromMonth,
      this.conditions.toMonth,
    );
    this.loadCampaigns();
    this.loadZoneId();
    this.initConversionStatus();
    this.showReport();
  }

  initConditions() {
    let fromDate: string = this.momentService.getMonthMonthsBefore(12);
    let toDate: string = this.momentService.getMonthToday();
    this.conditions = new MonthlyDeviceReportConditions(fromDate, toDate);
  }

  onChartSeriesChanged(selectedChartSeriesName: string) {
    if (selectedChartSeriesName === this.comparisonChartSeriesName) {
      this.comparisonChartSeriesName = this.chartSeriesName;
    }
    this.chartSeriesName = selectedChartSeriesName;
    this.drawBarChart();
  }

  onComparisonChartSeriesChanged(selectedChartComparisonSeriesName: string) {
    if (selectedChartComparisonSeriesName === this.chartSeriesName) {
      this.chartSeriesName = this.comparisonChartSeriesName;
    }
    this.comparisonChartSeriesName = selectedChartComparisonSeriesName;
    this.drawBarChart();
  }

  showReport() {
    this.isFindingReport = true;
    if (this.conditions.selectedPeriodBase == periodBase.conversionDate) {
      this.monthlyDeviceReportTableColumnNames =
        monthlyDeviceReportTableColumnNames;
      this.chartSeriesNames = monthlyDeviceReportChartSeriesNames;
    } else {
      this.monthlyDeviceReportTableColumnNames =
        monthlyDeviceReportTableColumnNamesByConfirmationDate;
      this.chartSeriesNames = reportChartSeriesByConfirmationDate;
      this.chartSeriesName = reportColumnName[reportColumnName.conversions];
      this.comparisonChartSeriesName =
        reportColumnName[reportColumnName.reward];
    }
    this.reportService
      .getMonthlyDeviceReport(
        this.siteService.getCurrentSiteId(),
        this.conditions,
        this.zoneId,
      )
      .subscribe(
        (monthlyDeviceReports: MonthlyDeviceReport[]) => {
          this.report = monthlyDeviceReports;
          this.saveConditions(localStorageName.monthlyDeviceReport);
          if (!this.report || this.report.length == 0) {
            this.isFindingReport = false;
            return;
          }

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
    const report = this.report ?? [];
    const offset = (this.currentPage - 1) * this.currentPageSize;
    this.tableData = report?.slice(offset, offset + this.currentPageSize);
    this.allItemsCount = report?.length;

    // Reset
    if (this.tableData.length > 0) {
      this.selectedMonthIndex = 0;
      this.selectedMonthData = this.tableData[0];
    } else {
      this.selectedMonthIndex = null;
      this.selectedMonthData = null;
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
    const oldSelectedPeriodBase = this.conditions.selectedPeriodBase;
    this.conditions = conditions;
    if (oldSelectedPeriodBase !== this.conditions.selectedPeriodBase) {
      this.resetConversionStatusSelector();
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

  private getMetricDisplayName(metricName: string): string {
    if (!metricName) return metricName;

    // Special abbreviations and formatting
    const displayNameMap: { [key: string]: string } = {
      clickThroughRate: "CTR",
      conversionRate: "CVR",
      transactionItems: "Transaction items",
      transactionAmount: "Transaction amount",
      earningsPerClick: "EPC",
    };

    if (displayNameMap[metricName]) {
      return displayNameMap[metricName];
    }

    // Default: capitalize first letter
    return metricName.charAt(0).toUpperCase() + metricName.slice(1).toLowerCase();
  }

  private capitalizeFirstLetter(text: string): string {
    if (!text) return text;
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  }

  drawBarChart() {
    const reports = this.report ?? [];
    const isPercentage1 = this.isPercentageMetric(this.chartSeriesName);
    const isPercentage2 = this.isPercentageMetric(this.comparisonChartSeriesName);
    const data = this.exportChartData(reports, this.chartSeriesName);
    const compareData = this.exportChartData(
      reports,
      this.comparisonChartSeriesName,
    );

    const mainTotal = data.reduce((sum, [_, value]) => sum + value, 0);
    const compareTotal = compareData.reduce(
      (sum, [_, value]) => sum + value,
      0,
    );
    const mainPercentages = data.map(([_, value], index) =>
      mainTotal > 0 ? ((value / mainTotal) * 100).toFixed(1) : "0",
    );
    const comparePercentages = compareData.map(([_, value], index) =>
      compareTotal > 0 ? ((value / compareTotal) * 100).toFixed(1) : "0",
    );

    // Disable formatLargeNumbers if either metric is percentage
    const shouldFormatLargeNumbers = !isPercentage1 && !isPercentage2;

    const chartOptions = this.chartService.createChartOptions({
      title: undefined,
      xAxisType: "category",
      yAxisTitle: undefined,
      formatLargeNumbers: shouldFormatLargeNumbers,
      data: [
        {
          name: this.getMetricDisplayName(this.chartSeriesName),
          type: "bar",
          data: data,
          marker: {
            enabled: false,
          },
        },
        {
          name: this.getMetricDisplayName(this.comparisonChartSeriesName),
          type: "bar",
          data: compareData,
          marker: {
            enabled: false,
          },
        },
      ],
    });

    this.addPercentageLabelsToChart(
      chartOptions,
      mainPercentages,
      comparePercentages,
    );

    this.chartOptions = chartOptions;
  }

  private addPercentageLabelsToChart(
    chartOptions: any,
    mainPercentages: string[],
    comparePercentages: string[],
  ): void {
    // create datalabels plugin
    chartOptions.options.plugins.datalabels = {
      anchor: "end",
      align: "top",
      color: (context: any) => {
        const bg = context.dataset.backgroundColor;
        return Array.isArray(bg) ? bg[context.dataIndex] : bg;
      },
      font: {
        weight: "bold",
        size: 12,
      },
      formatter: (value: number, context: any) => {
        let percentage = "";

        if (
          context.datasetIndex === 0 &&
          mainPercentages &&
          context.dataIndex < mainPercentages.length
        ) {
          percentage = mainPercentages[context.dataIndex];
          if (parseFloat(percentage) > 0) {
            return `${percentage}%`;
          }
        } else if (
          context.datasetIndex === 1 &&
          comparePercentages &&
          context.dataIndex < comparePercentages.length
        ) {
          percentage = comparePercentages[context.dataIndex];
          if (parseFloat(percentage) > 0) {
            return `${percentage}%`;
          }
        }

        return "";
      },
      display: function (context) {
        return context.dataset.data[context.dataIndex] > 0;
      },
    };

    // Add extra top space to make room for percentage labels
    if (!chartOptions.options?.scales?.y) {
      chartOptions.options = chartOptions.options ?? {};
      chartOptions.options.scales = chartOptions.options.scales ?? {};
      chartOptions.options.scales.y = { padding: { top: 30 } };
    } else if (!chartOptions.options.scales.y.padding) {
      chartOptions.options.scales.y = {
        ...chartOptions.options.scales.y,
        padding: {
          top: 30,
        },
      };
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

  private exportChartData(
    reports: MonthlyDeviceReport[],
    chartSeriesName: string,
  ): [string, number][] {
    const data: [string, number][] = [];
    const isPercentage = this.isPercentageMetric(chartSeriesName);
    const multiplier = isPercentage ? 100 : 1;

    deviceReportDeviceTypes.forEach((deviceType) => {
      let totalValue = 0;

      reports.forEach((report) => {
        report.report.forEach((item) => {
          if (item.deviceType === deviceType) {
            totalValue += item[chartSeriesName] as number;
          }
        });
      });

      // Multiply by 100 for percentage metrics
      data.push([this.capitalizeFirstLetter(deviceType), totalValue * multiplier]);
    });

    return data;
  }

  onDownloadButtonClick(event: Event): void {
    event.preventDefault();
    event.stopPropagation();

    const flatten = (data: MonthlyDeviceReport[]) => {
      return data.reduce((acc, m) => {
        for (const r of m.report) {
          acc.push({
            month: m.month,
            deviceType: r.deviceType,
            ...r,
          });
        }
        return acc;
      }, [] as any[]);
    };

    this.exportTableToCSV(
      flatten(this.report),
      monthlyDeviceReportTableColumnNames,
      this.conditions.fromMonth,
      this.conditions.toMonth,
      exportFileLocalizationNames.monthlyDeviceReport,
    );
  }

  // Mobile mode
  selectMonth(index: number): void {
    this.selectedMonthIndex = index;
    this.selectedMonthData = this.tableData[index];
  }

  ngOnDestroy() {
    Chart.unregister(ChartDataLabels);
  }
}
