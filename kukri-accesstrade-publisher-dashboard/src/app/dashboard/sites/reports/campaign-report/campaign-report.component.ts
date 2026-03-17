import { Component } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { ChartConfiguration } from "chart.js";
import {
  campaignReportChartSeriesNames,
  campaignReportTableColumnNames,
  campaignReportTableColumnNamesByConfirmationDate,
  defaultPeriodForDailyReport,
  exportFileLocalizationNames,
  googleChartsBarChart,
  localStorageName,
  periodBase,
  reportChartSeriesByConfirmationDate,
  reportColumnName,
  reportColumnType,
} from "../../../../shared/constants";
import {
  CampaignReport,
  CampaignReportConditions,
  ConversionReportConditions,
  Item,
  ItemGroup,
} from "../../../../shared/models";
import {
  CampaignService,
  ChartJsService,
  CountryService,
  CreativeService,
  DateRangePickerService,
  FileService,
  GoogleChartsService,
  LocalizationService,
  MomentService,
  PublisherAccountService,
  ReportService,
  SiteService,
} from "../../../../shared/services";
import { DateBasedReportComponent } from "../date-based-report.component";

@Component({
  templateUrl: "campaign-report.component.html",
  styleUrls: ["./campaign-report.component.scss"],
})
export class CampaignReportComponent extends DateBasedReportComponent {
  conditions: ConversionReportConditions;
  periodBase = periodBase;
  // Google charts table
  report: CampaignReport[];
  // tableOptions: GoogleTableOptions;

  tableData: CampaignReport[];
  currentPageSize: number = this.tablePageSizes[0];
  currentPage: number = 1;
  allItemsCount: number;

  // Google charts chart
  chartMajorAxis: string;
  chartSeriesName: string;
  chartSeriesNames: string[];
  // chartOptions: any;
  chartOptions: ChartConfiguration | null = null;
  barNumberOption: any = googleChartsBarChart.barNumberOption;
  isFullChartShown: boolean = false;
  currentTablePageSize: number;
  exportFileLocalizationNames = exportFileLocalizationNames;
  campaignReportTableColumnNames: string[] = [];
  numberOfCharsToBeDisplayed: number = 17;
  maxCharsCanBeDisplayed: number = 20;
  constructor(
    dateRangePickerService: DateRangePickerService,
    momentService: MomentService,
    creativeService: CreativeService,
    siteService: SiteService,
    campaignService: CampaignService,
    private translate: TranslateService,
    private chartService: ChartJsService,
    protected googleChartsService: GoogleChartsService,
    protected reportService: ReportService,
    protected localizationService: LocalizationService,
    protected fileService: FileService,
    protected countryService: CountryService,
    protected publisherAccountServcie: PublisherAccountService,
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
      publisherAccountServcie,
    );

    this.chartMajorAxis =
      reportColumnName[reportColumnName.campaignDisplayedName];
    this.chartSeriesName = reportColumnName[reportColumnName.conversions];
    this.dateTypeForSelector = [
      new ItemGroup(periodBase.conversionDate),
      new ItemGroup(periodBase.confirmationDate),
    ];
    this.selectedConversionStatus = new Item(this.conversionStatus.all);
    this.selectedDateType = new Item(periodBase.conversionDate);
  }

  ngOnInit() {
    this.initConditions();
    this.loadConditions(localStorageName.campaignReport);
    this.initDateRangePicker(this.conditions.fromDate, this.conditions.toDate);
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
    this.conditions = new CampaignReportConditions(fromDate, toDate);
  }

  onChartSeriesChanged(selectedChartSeriesName: string) {
    this.chartSeriesName = selectedChartSeriesName;
    this.drawBarChart();
  }

  showFullChart() {
    this.isFullChartShown = true;
    this.drawBarChart();
  }

  showTopChart() {
    this.isFullChartShown = false;
    this.drawBarChart();
  }

  showReport() {
    this.isFindingReport = true;
    if (this.conditions.selectedPeriodBase == this.periodBase.conversionDate) {
      this.campaignReportTableColumnNames = campaignReportTableColumnNames;
      this.chartSeriesNames = campaignReportChartSeriesNames;
    } else {
      this.campaignReportTableColumnNames =
        campaignReportTableColumnNamesByConfirmationDate;
      this.chartSeriesNames = reportChartSeriesByConfirmationDate;
      this.chartSeriesName = reportColumnName[reportColumnName.conversions];
    }

    this.reportService
      .getCampaignReport(
        this.siteService.getCurrentSiteId(),
        this.conditions,
        this.zoneId,
      )
      .subscribe(
        (campaignReports: CampaignReport[]) => {
          this.report = campaignReports;
          this.setCampaignNamesForReport(this.report);
          this.saveConditions(localStorageName.campaignReport);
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

  // drawTable() {
  //   // this.tableOptions = this.googleChartsService.getTableOptions(
  //   //   this.report,
  //   //   this.campaignReportTableColumnNames,
  //   // );
  //   // this.currentTablePageSize = this.tableOptions.options.pageSize;
  // }

  drawTable() {
    const offset = (this.currentPage - 1) * this.currentPageSize;
    this.tableData = this.report.slice(offset, offset + this.currentPageSize);
    this.allItemsCount = this.report.length;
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

  // Percentage metrics that need values multiplied by 100 for display
  private readonly PERCENTAGE_METRICS = [
    "conversionRate",
    "clickThroughRate",
  ];

  private isPercentageMetric(metricName: string): boolean {
    if (!metricName) return false;
    return this.PERCENTAGE_METRICS.includes(metricName);
  }

  drawBarChart() {
    let isColumnPercentageType: boolean =
      reportColumnType.percentage.indexOf(this.chartSeriesName) >= 0;

    let maxBarNumber = Math.min(
      googleChartsBarChart.defaultBarNumber,
      this.report.length,
    );
    if (this.isFullChartShown) {
      maxBarNumber = Math.min(
        googleChartsBarChart.top15BarNumber,
        this.report.length,
      );
    }
    // this.report.forEach(
    //   (campaign) =>
    //     (campaign.campaignDisplayedName =
    //       campaign.campaignName.length > this.maxCharsCanBeDisplayed
    //         ? campaign.campaignName.substring(
    //             0,
    //             this.numberOfCharsToBeDisplayed,
    //           ) + "..."
    //         : campaign.campaignName),
    // );
    // this.chartOptions = this.googleChartsService.getBarChartOptions(
    //   this.report,
    //   this.chartMajorAxis,
    //   this.chartSeriesName,
    //   isColumnPercentageType,
    //   maxBarNumber,
    // );

    const isPercentage = this.isPercentageMetric(this.chartSeriesName);
    const data: [string, number][] = this.report.map((item) => {
      const value = item[this.chartSeriesName] as number;
      return [item.campaignName, isPercentage ? value * 100 : value];
    });
    const sortedData = data.sort((a, b) => b[1] - a[1]);

    const topData = sortedData.slice(0, maxBarNumber);

    this.chartOptions = this.chartService.createChartOptions({
      title: undefined,
      xAxisType: "category",
      yAxisTitle: undefined,
      showYAxisTitle: false,
      formatLargeNumbers: !isPercentage,
      data: [
        {
          name: this.chartSeriesName,
          type: "bar",
          data: topData,
          lineWidth: 1,
          marker: {
            enabled: false,
          },
        },
      ],
    });
  }

  private setCampaignNamesForReport(campaignReports: CampaignReport[]) {
    if (!campaignReports) {
      return;
    }

    for (let i = 0; i < campaignReports.length; i++) {
      if (
        !campaignReports[i].campaignName ||
        campaignReports[i].campaignName.length == 0
      ) {
        campaignReports[i].campaignName =
          campaignReports[i].campaignId.toString();
      }
    }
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

  onDownloadButtonClick(event: Event): void {
    event.preventDefault();
    event.stopPropagation();

    this.exportTableToCSV(
      this.report,
      this.campaignReportTableColumnNames,
      this.conditions.fromDate,
      this.conditions.toDate,
      exportFileLocalizationNames.campaignReport,
    );
  }
}
