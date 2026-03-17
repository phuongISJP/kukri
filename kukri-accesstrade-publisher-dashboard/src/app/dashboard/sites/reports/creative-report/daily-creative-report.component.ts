import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { ChartConfiguration } from "chart.js";
import { ChartJsService } from "src/app/shared/services/common/chart-js.service";
import {
  CampaignService,
  ConversionReportConditions,
  CountryService,
  CreativeService,
  customReportChartSeriesNames,
  DailyCreativeReport,
  DailyCreativeReportConditions,
  DailyCreativeReports,
  dailyCreativeReportTableColumnNames,
  DateRangePickerService,
  defaultPeriodForDailyReport,
  exportFileLocalizationNames,
  FileService,
  GoogleChartsService,
  Item,
  LocalizationService,
  localStorageName,
  MomentService,
  periodBase,
  PublisherAccountService,
  reportColumnName,
  reportColumnType,
  ReportService,
  SiteService,
} from "../../../../shared";
import { DateBasedReportComponent } from "../date-based-report.component";

@Component({
  templateUrl: "daily-creative-report.component.html",
  styleUrls: ["./daily-creative-report.component.scss"],
})
export class DailyCreativeReportComponent extends DateBasedReportComponent {
  conditions: ConversionReportConditions;

  // Google charts table
  report: DailyCreativeReport[];
  allReportData: DailyCreativeReport[];
  comparisonReport: DailyCreativeReport[];
  tableData: DailyCreativeReport[];
  tableOptions: any;
  currentPageSize: number = this.tablePageSizes[0];
  currentPage: number = 1;
  allItemsCount: number;

  // Chart.js chart
  chartMajorAxis: string;
  chartSeriesName: string;
  chartSeriesNames: string[];
  comparisonChartSeriesName: string;
  // chartOptions: any;
  chartOptions: ChartConfiguration | null = null;
  dailyCreativeReportTableColumnNames = dailyCreativeReportTableColumnNames;
  exportFileLocalizationNames = exportFileLocalizationNames;

  constructor(
    private route: ActivatedRoute,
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
    this.comparisonChartSeriesName =
      reportColumnName[reportColumnName.conversions];
    this.chartSeriesNames = customReportChartSeriesNames;
  }

  ngOnInit() {
    this.initConditions();
    this.loadCampaigns();
    this.loadZoneId();

    this.route.params.subscribe((params) => {
      let campaignId: string = params["campaignId"];
      let campaignName: string = params["campaignName"];
      let creativeId: string = params["creativeId"];
      let creativeName: string = params["creativeName"];

      if (campaignId && campaignName && creativeId && creativeName) {
        let selectedCampaign: Item = new Item(campaignName, campaignId);
        let selectedCreative: Item = new Item(creativeName, creativeId);

        this.loadConditions(localStorageName.creativeReport);
        this.conditions.selectedCampaignId = campaignId;

        console.log("campaignId", campaignId, "CampainName", campaignName);
        this.initDateRangePicker(
          this.conditions.fromDate,
          this.conditions.toDate,
        );
        this.loadCreatives(selectedCampaign);
        this.onCreativeChanged(selectedCreative);
        this.initConversionStatus();
        this.showReport();
      } else {
        this.loadConditions(localStorageName.dailyCreativeReport);
        this.initDateRangePicker(
          this.conditions.fromDate,
          this.conditions.toDate,
        );
      }
      console.log("conditions", this.conditions);
    });
  }

  initConditions() {
    let fromDate: string = this.momentService.getDateDaysBefore(
      defaultPeriodForDailyReport,
    );
    let toDate: string = this.momentService.getDateToday();
    this.conditions = new DailyCreativeReportConditions(fromDate, toDate);
  }

  onComparisonChartSeriesChanged(selectedChartComparisonSeriesName: string) {
    this.comparisonChartSeriesName = selectedChartComparisonSeriesName;
    this.drawComparisonChart();
  }

  onChartSeriesChanged(selectedChartSeriesName: string) {
    this.chartSeriesName = selectedChartSeriesName;
    this.comparisonChartSeriesName = selectedChartSeriesName;
    this.drawComparisonChart();
  }

  showReport() {
    this.isFindingReport = true;

    this.reportService
      .getDailyCreativeReport(
        this.siteService.getCurrentSiteId(),
        this.conditions,
        false,
        this.zoneId,
      )
      .subscribe(
        (dailyCreativeReports: DailyCreativeReports) => {
          this.allReportData = dailyCreativeReports.report || [];
          this.saveConditions(localStorageName.dailyCreativeReport);
          if (!this.allReportData || this.allReportData.length == 0) {
            this.report = [];
            this.isFindingReport = false;
            return;
          }
          this.allItemsCount = this.allReportData.length;
          this.currentPage = 1;
          this.comparisonReport = this.allReportData;
          this.comparisonChartSeriesName =
            reportColumnName[reportColumnName.clicks];

          this.updatePaginatedReport();
          this.drawTable();
          this.drawComparisonChart();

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
    this.tableOptions = this.googleChartsService.getTableOptions(
      this.report,
      dailyCreativeReportTableColumnNames,
    );
    this.currentPageSize = this.tableOptions.options.pageSize;
  }

  setTablePageSize(size: number): void {
    this.tableOptions.options.pageSize = size;
    this.drawTable();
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

  drawComparisonChart() {
    let isColumnPercentageType: boolean =
      reportColumnType.percentage.indexOf(this.chartSeriesName) >= 0;
    let isComparisonColumnPercentageType: boolean =
      reportColumnType.percentage.indexOf(this.comparisonChartSeriesName) >= 0;
    const chartSeries = this.convertToChartSeries(
      this.allReportData,
      this.chartSeriesName,
      isColumnPercentageType,
      this.allReportData.length,
    );

    const comparisonChartSeries = this.convertToChartSeries(
      this.allReportData,
      this.comparisonChartSeriesName,
      isComparisonColumnPercentageType,
      this.allReportData.length,
    );
    this.chartOptions = this.chartService.createChartOptions({
      title: undefined,
      xAxisType: "datetime",
      yAxisTitle: undefined,
      showYAxisTitle: false,
      showLegend: true,
      data: [
        {
          name: this.localizationService.translate(this.chartSeriesName),
          type: "line",
          data: chartSeries,
          lineWidth: 2,
          marker: {
            enabled: true,
            radius: 6,
            lineColor: "#FFFFFF",
            lineWidth: 1,
          },
        },
        {
          name: this.localizationService.translate(
            this.comparisonChartSeriesName,
          ),
          type: "line",
          data: comparisonChartSeries,
          lineWidth: 2,
          marker: {
            enabled: true,
            radius: 6,
            lineColor: "#FFFFFF",
            lineWidth: 1,
          },
        },
      ],
    });
  }

  private convertToChartSeries(
    report: DailyCreativeReport[],
    chartSeriesName: string,
    isColumnPercentageType: boolean,
    maxBarNumber: number,
  ): Array<[number, number]> {
    // Convert data from CreativeReport to [Date.UTC, value][]
    let data: [number, number][] = report.map((item) => {
      // Get value for X-axis (datetime)
      let dateValue = item.date || new Date();
      // Parse date and convert to Date.UTC
      let date = new Date(dateValue);
      let utcTime = Date.UTC(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
      );

      // Get value for Y-axis
      let value: number =
        isColumnPercentageType && item[chartSeriesName] > 1
          ? 1
          : Number(item[chartSeriesName]) || 0;

      return [utcTime, value];
    });

    data.sort((a, b) => b[1] - a[1]);

    return data.slice(0, maxBarNumber);
  }

  onStatusChanged(selectedStatus: Item) {
    this.selectedConversionStatus = selectedStatus;
    this.conditions.selectedConversionStatus = selectedStatus.name;
  }

  onUpdateConditions(conditions: ConversionReportConditions) {
    const oldSelectedPeriodBase = this.conditions.selectedPeriodBase;
    this.conditions = conditions;
    if (oldSelectedPeriodBase !== this.conditions.selectedPeriodBase) {
      this.resetConversionStatusSelector();
    }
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

  changePendingStatusToAll() {
    if (
      this.conditions.selectedConversionStatus == this.conversionStatus.pending
    ) {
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
      this.allReportData,
      dailyCreativeReportTableColumnNames,
      this.conditions.fromDate,
      this.conditions.toDate,
      exportFileLocalizationNames.creativeDailyReport,
    );
  }
}
