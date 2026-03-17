import { Component } from "@angular/core";
import { DateBasedReportComponent } from "../date-based-report.component";

import { TranslateService } from "@ngx-translate/core";
import { ChartConfiguration } from "chart.js";
import {
  CampaignService,
  ChartJsService,
  ConversionReportConditions,
  CountryService,
  CreativeService,
  DateRangePickerService,
  FileService,
  GoogleChartsService,
  Item,
  ItemGroup,
  LocalizationService,
  MomentService,
  PublisherAccountService,
  ReportService,
  SiteService,
  defaultPeriodForDailyReport,
  exportFileLocalizationNames,
  fractionalDigitCountInExportedReport,
  googleChartsBarChart,
  localStorageName,
  periodBase,
  periodExportLocalizationNames,
  reportColumnName,
} from "../../../../shared";
import { periodTo } from "../../../../shared/constants/ai-optimizer/ai-optimizer";
import {
  maxDaysReport,
  subIdReportChartSeriesNames,
  subIdReportTableColumnNames,
  subIdTypes,
} from "../../../../shared/constants/reports/sub-id-report";
import { SubIdReportConditions } from "../../../../shared/models/reports/sub-report/sub-id-report-conditions.model";
import { SubIdReport } from "../../../../shared/models/reports/sub-report/sub-id-report.model";

@Component({
  selector: "app-sub-report",
  templateUrl: "./sub-id-report.component.html",
  styleUrls: ["./sub-id-report.component.scss"],
})
export class SubIdReportComponent extends DateBasedReportComponent {
  periodBase = periodBase;
  subIdSelector: ItemGroup[] = subIdTypes;

  conditions: ConversionReportConditions;
  defaultSubIdType = new Item('ALL');
  report: SubIdReport[];

  tableData: SubIdReport[];
  currentPageSize: number = this.tablePageSizes[0];
  currentPage: number = 1;
  allItemsCount: number;

  chartMajorAxis: string;
  chartSeriesName: string;
  chartSeriesNames: string[];
  barNumberOption: any = googleChartsBarChart.barNumberOption;
  isFullChartShown: boolean = false;
  currentTablePageSize: number;
  exportFileLocalizationNames = exportFileLocalizationNames;
  subIdReportTableColumnNames: string[] = [];
  subIdReportTableColumnNamesDispayed: string[] = [];
  numberOfCharsToBeDisplayed: number = 17;
  maxCharsCanBeDisplayed: number = 20;

  chartOptions: ChartConfiguration | null = null;

  constructor(
    dateRangePickerService: DateRangePickerService,
    momentService: MomentService,
    siteService: SiteService,
    campaignService: CampaignService,
    creativeService: CreativeService,
    private translate: TranslateService,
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
    this.chartMajorAxis = reportColumnName[reportColumnName.subIdDisplayedName];
    this.chartSeriesName = reportColumnName[reportColumnName.conversions];
    this.selectedSubIdType = this.defaultSubIdType;
  }

  ngOnInit() {
    this.initConditions();
    this.loadConditions(localStorageName.subIdReport);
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
    this.conditions = new SubIdReportConditions(fromDate, toDate);
    this.conditions.selectedSubIdType = this.defaultSubIdType.name;
  }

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
    const data = this.report.slice(0, maxBarNumber);
    const isPercentage = this.isPercentageMetric(this.chartSeriesName);
    const seriesData: [string, number][] = data.map((item) => [
      item.subId,
      isPercentage ? (item[this.chartSeriesName] as number) * 100 : item[this.chartSeriesName],
    ]);

    this.chartOptions = this.chartService.createChartOptions({
      formatLargeNumbers: !isPercentage,
      title: undefined,
      yAxisTitle: undefined,
      xAxisType: "category",
      data: [
        {
          marker: { enabled: false },
          name: this.chartSeriesName,
          data: seriesData,
          type: "bar",
        },
      ],
    });
  }

  showReport() {
    this.isFindingReport = true;
    this.subIdReportTableColumnNames = [
      reportColumnName[reportColumnName.subId],
    ].concat(subIdReportTableColumnNames);
    this.subIdReportTableColumnNamesDispayed = [
      this.conditions.selectedSubIdType,
    ].concat(subIdReportTableColumnNames);
    this.chartSeriesNames = subIdReportChartSeriesNames;
    this.reportService
      .getSubIdReport(
        this.siteService.getCurrentSiteId(),
        this.conditions,
        this.zoneId,
      )
      .subscribe(
        (subIdReports: SubIdReport[]) => {
          this.report = subIdReports;
          this.saveConditions(localStorageName.subIdReport);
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

  onSubIdTypeChanged(selectedSubIdType: Item) {
    this.selectedSubIdType = selectedSubIdType;

    if (selectedSubIdType != null) {
      this.conditions.selectedSubIdType = selectedSubIdType.name;
    } else {
      this.conditions.selectedSubIdType = this.defaultSubIdType.name;
    }
  }

  exportSubIdTableToCSV(
    report: any[],
    reportHeader: string[],
    periodFrom: string,
    periodTo: string,
    exportFileName: string,
  ): void {
    this.showLoadingBtn = true;
    const reportHeaderClone: string[] = reportHeader.slice();
    let reportToExport: string[][] = [];

    reportToExport = this.googleChartsService.jsonArrayToDataTable(
      report,
      this.subIdReportTableColumnNames.slice(),
    );
    this.localizationService.localizeMultiple(reportHeaderClone);
    reportToExport.unshift(reportHeaderClone);
    this.reportService.roundNumericReportData(
      reportToExport,
      fractionalDigitCountInExportedReport,
    );

    let localizationParameters: { [key: string]: string } = {};
    localizationParameters[periodExportLocalizationNames.periodFrom] =
      periodFrom;
    localizationParameters[periodExportLocalizationNames.periodTo] = periodTo;
    this.localizationService
      .localizeWithParameters(exportFileName, localizationParameters)
      .subscribe((fileName) => {
        this.fileService.downloadCSVFile(reportToExport, fileName);
        setTimeout(() => {
          this.showLoadingBtn = false;
        }, 1000);
      });
  }

  initDateRangePicker(fromDate: string, toDate: string) {
    this.dateRangePicker =
      this.dateRangePickerService.generateDateRangePickerOptions(
        fromDate,
        toDate,
        periodTo,
        maxDaysReport,
      );
  }

  changePendingStatusToAll() {
    if (
      this.conditions.selectedConversionStatus == this.conversionStatus.pending
    ) {
      this.conditions.selectedConversionStatus = this.conversionStatus.all;
      this.selectedConversionStatus = new Item(this.conversionStatus.all);
    }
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
      subIdReportTableColumnNames,
      this.conditions.fromDate,
      this.conditions.toDate,
      exportFileLocalizationNames.subIdReport,
    );
  }
}
