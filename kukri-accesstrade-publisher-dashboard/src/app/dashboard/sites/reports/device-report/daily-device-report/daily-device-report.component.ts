import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { ChartConfiguration } from "chart.js";
import {
  dailyDeviceReportChartSeriesNames,
  dailyDeviceReportTableColumnNames,
  dailyDeviceReportTableColumnNamesByConfirmationDate,
  defaultPeriodForDailyReport,
  deviceReportDeviceTypes,
  exportFileLocalizationNames,
  localStorageName,
  reportChartSeriesByConfirmationDate,
  reportColumnName,
} from "../../../../../shared/constants";
import { periodBase } from "../../../../../shared/constants/reports/report-conditions";
import {
  ConversionReportConditions,
  DailyDeviceReport,
  DailyDeviceReportConditions,
  Item,
  ItemGroup,
} from "../../../../../shared/models";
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
} from "../../../../../shared/services";
import { DateBasedReportComponent } from "../../date-based-report.component";

@Component({
  templateUrl: "daily-device-report.component.html",
  styleUrls: ["./daily-device-report.component.scss"],
})
export class DailyDeviceReportComponent extends DateBasedReportComponent {
  conditions: ConversionReportConditions;
  periodBase = periodBase;
  isDisplaySearchResult: boolean;

  // Goolge charts table
  report: DailyDeviceReport[];

  tableData: DailyDeviceReport[];
  currentPageSize: number = this.tablePageSizes[0];
  currentPage: number = 1;
  allItemsCount: number;

  // Goolge charts chart
  chartMajorAxis: string;
  chartSeriesName: string;
  chartSeriesNames: string[];
  currentTablePageSize: number;
  dailyDeviceReportTableColumnNames = dailyDeviceReportTableColumnNames;
  exportFileLocalizationNames = exportFileLocalizationNames;
  needToBeFlattenedReportPropertyName: string = "report";

  // Mobile mode
  selectedDateIndex: number | null = null;
  selectedDateData: DailyDeviceReport | null = null;

  chartOptions: ChartConfiguration | null = null;
  constructor(
    private route: ActivatedRoute,
    creativeService: CreativeService,
    siteService: SiteService,
    campaignService: CampaignService,
    dateRangePickerService: DateRangePickerService,
    momentService: MomentService,
    private chartService: ChartJsService,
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

    this.chartMajorAxis = reportColumnName[reportColumnName.date];
    this.chartSeriesName = reportColumnName[reportColumnName.clicks];
    this.dateTypeForSelector = [
      new ItemGroup(periodBase.conversionDate),
      new ItemGroup(periodBase.confirmationDate),
    ];
    this.selectedDateType = new Item(periodBase.conversionDate);
    this.selectedConversionStatus = new Item(this.conversionStatus.all);
  }

  ngOnInit() {
    this.initConditions();
    this.loadCampaigns();
    this.loadZoneId();
    this.route.params.subscribe((params) => {
      let month: string = params["month"];

      if (month) {
        this.loadConditions(localStorageName.monthlyDeviceReport);
        this.conditions.fromDate =
          this.momentService.getStartDateOfMonth(month);
        this.conditions.toDate =
          this.momentService.getEndDateOfMonthByGivenDate(
            this.conditions.fromDate,
          );
        this.initDateRangePicker(
          this.conditions.fromDate,
          this.conditions.toDate,
        );
        this.showReport();
      } else {
        this.loadConditions(localStorageName.dailyDeviceReport);
        this.initDateRangePicker(
          this.conditions.fromDate,
          this.conditions.toDate,
        );
        this.showReport();
      }
    });
    this.initConversionStatus();
  }

  initConditions() {
    let fromDate: string = this.momentService.getDateDaysBefore(
      defaultPeriodForDailyReport - 1,
    );
    let toDate: string = this.momentService.getDateToday();
    this.conditions = new DailyDeviceReportConditions(fromDate, toDate);
  }

  onChartSeriesChanged(selectedChartSeriesName: string) {
    this.chartSeriesName = selectedChartSeriesName;
    this.drawLineChart();
  }

  showReport() {
    this.isFindingReport = true;
    this.isDisplaySearchResult = true;
    if (this.conditions.selectedPeriodBase == periodBase.conversionDate) {
      this.dailyDeviceReportTableColumnNames =
        dailyDeviceReportTableColumnNames;
      this.chartSeriesNames = dailyDeviceReportChartSeriesNames;
    } else {
      this.dailyDeviceReportTableColumnNames =
        dailyDeviceReportTableColumnNamesByConfirmationDate;
      this.chartSeriesNames = reportChartSeriesByConfirmationDate;
      this.chartSeriesName = reportColumnName[reportColumnName.conversions];
    }
    this.reportService
      .getDailyDeviceReport(
        this.siteService.getCurrentSiteId(),
        this.conditions,
        this.zoneId,
      )
      .subscribe(
        (monthlyDeviceReports: DailyDeviceReport[]) => {
          this.report = monthlyDeviceReports;
          this.saveConditions(localStorageName.dailyDeviceReport);
          if (!this.report || this.report.length == 0) {
            this.isFindingReport = false;
            return;
          }

          this.drawTable();
          this.drawLineChart();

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
      this.selectedDateIndex = 0;
      this.selectedDateData = this.tableData[0];
    } else {
      this.selectedDateIndex = null;
      this.selectedDateData = null;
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

  // Percentage metrics that need values multiplied by 100 for display
  private readonly PERCENTAGE_METRICS = [
    "conversionRate",
    "clickThroughRate",
  ];

  private isPercentageMetric(metricName: string): boolean {
    if (!metricName) return false;
    return this.PERCENTAGE_METRICS.includes(metricName);
  }

  drawLineChart() {
    const isPercentage = this.isPercentageMetric(this.chartSeriesName);
    const multiplier = isPercentage ? 100 : 1;

    const series = deviceReportDeviceTypes.map((deviceReportDeviceType) => {
      const seriesData: [number, number][] = [];
      this.report.forEach((reportDevice) => {
        reportDevice.report.forEach((item) => {
          if (item.deviceType === deviceReportDeviceType) {
            seriesData.push([
              new Date(reportDevice.date).getTime(),
              (item[this.chartSeriesName] as number) * multiplier,
            ]);
          }
        });
      });
      return {
        seriesName: deviceReportDeviceType,
        seriesData,
      };
    });

    // Disable formatLargeNumbers if percentage metric
    if (isPercentage) {
      this.chartOptions = this.chartService.createChartOptions({
        title: undefined,
        xAxisType: "datetime",
        yAxisTitle: undefined,
        showYAxisTitle: false,
        showLegend: true,
        formatLargeNumbers: false,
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
    } else {
      this.chartOptions = this.chartService.generateTimeSeriesLineChart(series);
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

    const flatten = (data: DailyDeviceReport[]) => {
      return data.reduce((acc, m) => {
        for (const r of m.report) {
          acc.push({
            date: m.date,
            deviceType: r.deviceType,
            ...r,
          });
        }
        return acc;
      }, [] as any[]);
    };

    this.exportTableToCSV(
      flatten(this.report),
      dailyDeviceReportTableColumnNames,
      this.conditions.fromDate,
      this.conditions.toDate,
      exportFileLocalizationNames.dailyDeviceReport,
    );
  }

  // Mobile mode
  selectDate(index: number): void {
    this.selectedDateIndex = index;
    this.selectedDateData = this.tableData[index];
  }
}
