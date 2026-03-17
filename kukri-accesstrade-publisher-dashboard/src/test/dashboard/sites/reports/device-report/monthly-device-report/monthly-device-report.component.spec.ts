import { TestBed, inject } from "@angular/core/testing";
import { of, Subject, throwError } from "rxjs";
import {
  CampaignService,
  conversionStatus,
  CountryService,
  CreativeService,
  DateRangePickerService,
  FileService,
  GoogleChartsService,
  Item,
  LocalizationService,
  MomentService,
  periodBase,
  PublisherAccountService,
  ReportService,
  SiteService,
} from "../../../../../../app/shared";
import { ChartJsService } from "../../../../../../app/shared/services/common/chart-js.service";
import { ChartColorService } from "../../../../../../app/shared/services/common/chart-color.service";
import { MonthlyDeviceReportComponent } from "../../../../../../app/dashboard/sites/reports/device-report/monthly-device-report/monthly-device-report.component";
import { TranslateService } from "@ngx-translate/core";

class MockCreativeService {
  listCreativeSummaries(): any {
    return null;
  }
}

class MockSiteService {
  getCurrentSiteId(): number {
    return 1;
  }
}

class MockCampaignService {
  listAffiliatedRejectedProhibitedCampaignsName(): any {
    return null;
  }
}

class MockDateRangePickerService {
  generateOptions(): any {
    return { options: { locale: {} }, range: "" };
  }
  getDateRanges(): any {
    return {};
  }
  generateMonthRangePickerOptions(): any {
    return { options: { locale: {} }, range: "" };
  }
  reportRanges: any = {};
}

class MockMomentService {
  getDateDaysBefore(days: number): string {
    return "2024-01-01";
  }
  getDateToday(): string {
    return "2024-01-31";
  }
  getMonthMonthsBefore(months: number): string {
    return "2024-01";
  }
  formatDate(date: any, format?: string): string {
    return "2024-01-01";
  }
  formatMonth(date: any, format?: string): string {
    return format === "MMM YYYY" ? "Jan 2024" : "2024-01";
  }
  getMomentDate(date: string): any {
    return date;
  }
  mediumDateFormat: string = "MMM DD, YYYY";
  longMonthFormat: string = "MMM YYYY";
}

class MockChartJsService {
  createChartOptions(config: any): any {
    return {
      type: "bar",
      data: { datasets: [] },
      options: { scales: { y: {} }, plugins: {} },
    };
  }
  generateTimeSeriesLineChart(): any {
    return { type: "line", data: { datasets: [] }, options: {} };
  }
}

class MockChartColorService {
  getColor(index: number): string {
    return "#000000";
  }
}

class MockTranslateService {
  onLangChange = new Subject<any>();
}

class MockGoogleChartsService {
  createComparisonReportDataTable(): any[] {
    return [];
  }
  createComparisonReportForDownloadingFromDataTable(): any[] {
    return [];
  }
}

class MockReportService {
  getMonthlyDeviceReport(): any {
    return null;
  }
}

class MockLocalizationService {
  localize(key: string): any {
    return null;
  }
  translate(key: string): string {
    return key;
  }
}

class MockFileService {
  downloadFile(): void {}
}

class MockCountryService {
  isPendingFormerchantPayment(): any {
    return null;
  }
  isMerchantPaymentApprovedEnable(): any {
    return null;
  }
  getZoneId(): any {
    return null;
  }
}

class MockPublisherAccountService {
  getCurrency(): any {
    return null;
  }
  getEmail(): any {
    return null;
  }
}

function createMockMonthlyDeviceReport(overrides: any = {}): any {
  return {
    month: "2024-01",
    report: [
      { deviceType: "desktop", impressions: 100, clicks: 10, conversions: 1, reward: 500 },
      { deviceType: "mobile", impressions: 200, clicks: 20, conversions: 2, reward: 1000 },
    ],
    ...overrides,
  };
}

describe("MonthlyDeviceReportComponent", () => {
  let underTest: MonthlyDeviceReportComponent;
  const mockCreativeService = new MockCreativeService();
  const mockSiteService = new MockSiteService();
  const mockCampaignService = new MockCampaignService();
  const mockDateRangePickerService = new MockDateRangePickerService();
  const mockMomentService = new MockMomentService();
  const mockChartJsService = new MockChartJsService();
  const mockChartColorService = new MockChartColorService();
  const mockTranslateService = new MockTranslateService();
  const mockGoogleChartsService = new MockGoogleChartsService();
  const mockReportService = new MockReportService();
  const mockLocalizationService = new MockLocalizationService();
  const mockFileService = new MockFileService();
  const mockCountryService = new MockCountryService();
  const mockPublisherAccountService = new MockPublisherAccountService();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: CreativeService, useValue: mockCreativeService },
        { provide: SiteService, useValue: mockSiteService },
        { provide: CampaignService, useValue: mockCampaignService },
        { provide: DateRangePickerService, useValue: mockDateRangePickerService },
        { provide: MomentService, useValue: mockMomentService },
        { provide: ChartJsService, useValue: mockChartJsService },
        { provide: ChartColorService, useValue: mockChartColorService },
        { provide: TranslateService, useValue: mockTranslateService },
        { provide: GoogleChartsService, useValue: mockGoogleChartsService },
        { provide: ReportService, useValue: mockReportService },
        { provide: LocalizationService, useValue: mockLocalizationService },
        { provide: FileService, useValue: mockFileService },
        { provide: CountryService, useValue: mockCountryService },
        { provide: PublisherAccountService, useValue: mockPublisherAccountService },
      ],
    });
  });

  beforeEach(
    inject(
      [
        CreativeService,
        SiteService,
        CampaignService,
        DateRangePickerService,
        MomentService,
        ChartJsService,
        ChartColorService,
        TranslateService,
        GoogleChartsService,
        ReportService,
        LocalizationService,
        FileService,
        CountryService,
        PublisherAccountService,
      ],
      (
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        chartJsService: ChartJsService,
        chartColorService: ChartColorService,
        translateService: TranslateService,
        googleChartsService: GoogleChartsService,
        reportService: ReportService,
        localizationService: LocalizationService,
        fileService: FileService,
        countryService: CountryService,
        publisherAccountService: PublisherAccountService,
      ) => {
        underTest = new MonthlyDeviceReportComponent(
          creativeService,
          siteService,
          campaignService,
          dateRangePickerService,
          momentService,
          chartJsService,
          chartColorService,
          translateService as any,
          googleChartsService,
          reportService,
          localizationService,
          fileService,
          countryService,
          publisherAccountService,
        );
      },
    ),
  );

  it("Method create SHOULD create component instance", () => {
    // given

    // when

    // then
    expect(underTest).toBeDefined();
  });

  it("Method constructor SHOULD set default chart series names", () => {
    // given

    // when

    // then
    expect(underTest.chartSeriesName).toBeDefined();
    expect(underTest.comparisonChartSeriesName).toBeDefined();
  });

  it("Method initConditions SHOULD initialize conditions with 12-month range", () => {
    // given

    // when
    underTest.initConditions();

    // then
    expect(underTest.conditions).toBeDefined();
    expect(underTest.conditions.fromMonth).toBeDefined();
    expect(underTest.conditions.toMonth).toBeDefined();
  });

  it("Method showReport SHOULD fetch monthly device report from service", () => {
    // given
    const reports = [
      createMockMonthlyDeviceReport({ month: "2024-01" }),
      createMockMonthlyDeviceReport({ month: "2024-02" }),
    ];
    spyOn(mockReportService, "getMonthlyDeviceReport").and.returnValue(
      of(reports),
    );
    underTest.initConditions();
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(mockReportService.getMonthlyDeviceReport).toHaveBeenCalled();
    expect(underTest.report.length).toBe(2);
    expect(underTest.isFindingReport).toBe(false);
  });

  it("Method showReport SHOULD handle empty report", () => {
    // given
    spyOn(mockReportService, "getMonthlyDeviceReport").and.returnValue(
      of([]),
    );
    underTest.initConditions();
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(underTest.isFindingReport).toBe(false);
  });

  it("Method showReport SHOULD handle error from service", () => {
    // given
    spyOn(mockReportService, "getMonthlyDeviceReport").and.returnValue(
      throwError("error"),
    );
    underTest.initConditions();
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(underTest.isFailed).toBe(true);
    expect(underTest.isFindingReport).toBe(false);
  });

  it("Method showReport SHOULD switch table columns when confirmation date is selected", () => {
    // given
    spyOn(mockReportService, "getMonthlyDeviceReport").and.returnValue(
      of([]),
    );
    underTest.initConditions();
    underTest.conditions.selectedPeriodBase = periodBase.confirmationDate;
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(underTest.isFindingReport).toBe(false);
  });

  it("Method drawTable SHOULD paginate report data", () => {
    // given
    underTest.report = [
      createMockMonthlyDeviceReport({ month: "2024-01" }),
      createMockMonthlyDeviceReport({ month: "2024-02" }),
      createMockMonthlyDeviceReport({ month: "2024-03" }),
    ];
    underTest.currentPage = 1;
    underTest.currentPageSize = 2;

    // when
    underTest.drawTable();

    // then
    expect(underTest.tableData.length).toBe(2);
    expect(underTest.allItemsCount).toBe(3);
  });

  it("Method drawTable SHOULD set selectedMonthIndex and selectedMonthData when data exists", () => {
    // given
    underTest.report = [
      createMockMonthlyDeviceReport({ month: "2024-01" }),
    ];
    underTest.currentPage = 1;
    underTest.currentPageSize = 10;

    // when
    underTest.drawTable();

    // then
    expect(underTest.selectedMonthIndex).toBe(0);
    expect(underTest.selectedMonthData).toBeDefined();
  });

  it("Method drawTable SHOULD handle empty report", () => {
    // given
    underTest.report = [];
    underTest.currentPage = 1;
    underTest.currentPageSize = 10;

    // when
    underTest.drawTable();

    // then
    expect(underTest.tableData.length).toBe(0);
    expect(underTest.allItemsCount).toBe(0);
  });

  it("Method drawBarChart SHOULD not draw chart when report is empty", () => {
    // given
    underTest.report = [];

    // when
    underTest.drawBarChart();

    // then
    expect(underTest.chartOptions).toBeFalsy();
  });

  it("Method drawBarChart SHOULD draw bar chart when report has data", () => {
    // given
    underTest.report = [createMockMonthlyDeviceReport()];
    underTest.chartSeriesName = "impressions";
    underTest.comparisonChartSeriesName = "clicks";

    // when
    underTest.drawBarChart();

    // then
    expect(underTest.chartOptions).toBeDefined();
  });

  it("Method onChartSeriesChanged SHOULD update chart series name", () => {
    // given
    underTest.comparisonChartSeriesName = "clicks";
    underTest.chartSeriesName = "impressions";
    underTest.report = [createMockMonthlyDeviceReport()];

    // when
    underTest.onChartSeriesChanged("conversions");

    // then
    expect(underTest.chartSeriesName).toBe("conversions");
  });

  it("Method onChartSeriesChanged SHOULD swap when selecting same as comparison", () => {
    // given
    underTest.comparisonChartSeriesName = "clicks";
    underTest.chartSeriesName = "impressions";
    underTest.report = [createMockMonthlyDeviceReport()];

    // when
    underTest.onChartSeriesChanged("clicks");

    // then
    expect(underTest.chartSeriesName).toBe("clicks");
    expect(underTest.comparisonChartSeriesName).toBe("impressions");
  });

  it("Method onComparisonChartSeriesChanged SHOULD update comparison series name", () => {
    // given
    underTest.chartSeriesName = "impressions";
    underTest.report = [createMockMonthlyDeviceReport()];

    // when
    underTest.onComparisonChartSeriesChanged("conversions");

    // then
    expect(underTest.comparisonChartSeriesName).toBe("conversions");
  });

  it("Method onComparisonChartSeriesChanged SHOULD swap when selecting same as main", () => {
    // given
    underTest.chartSeriesName = "impressions";
    underTest.comparisonChartSeriesName = "clicks";
    underTest.report = [createMockMonthlyDeviceReport()];

    // when
    underTest.onComparisonChartSeriesChanged("impressions");

    // then
    expect(underTest.comparisonChartSeriesName).toBe("impressions");
    expect(underTest.chartSeriesName).toBe("clicks");
  });

  it("Method onPageChanged SHOULD update current page and redraw table", () => {
    // given
    underTest.initConditions();
    underTest.report = [createMockMonthlyDeviceReport()];

    // when
    underTest.onPageChanged(2);

    // then
    expect(underTest.currentPage).toBe(2);
    expect(underTest.conditions.page).toBe(2);
  });

  it("Method onPageSizeChanged SHOULD update page size and reset to page 1", () => {
    // given
    underTest.initConditions();
    underTest.report = [createMockMonthlyDeviceReport()];

    // when
    underTest.onPageSizeChanged(50);

    // then
    expect(underTest.currentPageSize).toBe(50);
    expect(underTest.currentPage).toBe(1);
  });

  it("Method onDateTypeChanged SHOULD update selected date type on conditions", () => {
    // given
    underTest.initConditions();
    underTest.isPendingAndApprovedForMerchantPayment = false;
    underTest.isMerchantPaymentApproved = false;
    const dateType = new Item(periodBase.confirmationDate);

    // when
    underTest.onDateTypeChanged(dateType);

    // then
    expect(underTest.conditions.selectedPeriodBase).toBe(
      periodBase.confirmationDate,
    );
  });

  it("Method onStatusChanged SHOULD update conversion status", () => {
    // given
    underTest.initConditions();
    const status = new Item(conversionStatus.approved);

    // when
    underTest.onStatusChanged(status);

    // then
    expect(underTest.conditions.selectedConversionStatus).toBe(
      conversionStatus.approved,
    );
  });

  it("Method changePendingStatusToAll SHOULD change pending to all", () => {
    // given
    underTest.initConditions();
    underTest.conditions.selectedConversionStatus = conversionStatus.pending;

    // when
    underTest.changePendingStatusToAll();

    // then
    expect(underTest.conditions.selectedConversionStatus).toBe(
      conversionStatus.all,
    );
  });

  it("Method changePendingStatusToAll SHOULD not change non-pending status", () => {
    // given
    underTest.initConditions();
    underTest.conditions.selectedConversionStatus = conversionStatus.approved;

    // when
    underTest.changePendingStatusToAll();

    // then
    expect(underTest.conditions.selectedConversionStatus).toBe(
      conversionStatus.approved,
    );
  });

  it("Method getSelectedPeriodText SHOULD return period text", () => {
    // given
    underTest.initConditions();

    // when
    const result = underTest.getSelectedPeriodText();

    // then
    expect(result).toBeDefined();
  });

  it("Method onUpdateConditions SHOULD update conditions", () => {
    // given
    underTest.initConditions();
    underTest.isPendingAndApprovedForMerchantPayment = false;
    underTest.isMerchantPaymentApproved = false;
    const newConditions = {
      ...underTest.conditions,
      selectedPeriodBase: periodBase.conversionDate,
    } as any;

    // when
    underTest.onUpdateConditions(newConditions);

    // then
    expect(underTest.conditions).toBe(newConditions);
  });

  it("Method onDownloadButtonClick SHOULD trigger CSV export", () => {
    // given
    underTest.initConditions();
    underTest.report = [createMockMonthlyDeviceReport()];
    spyOn(underTest, "exportTableToCSV");
    const event = new Event("click");
    spyOn(event, "preventDefault");
    spyOn(event, "stopPropagation");

    // when
    underTest.onDownloadButtonClick(event);

    // then
    expect(event.preventDefault).toHaveBeenCalled();
    expect(event.stopPropagation).toHaveBeenCalled();
    expect(underTest.exportTableToCSV).toHaveBeenCalled();
  });

  it("Method selectMonth SHOULD update selected month index and data", () => {
    // given
    underTest.report = [
      createMockMonthlyDeviceReport({ month: "2024-01" }),
      createMockMonthlyDeviceReport({ month: "2024-02" }),
    ];
    underTest.currentPage = 1;
    underTest.currentPageSize = 10;
    underTest.drawTable();

    // when
    underTest.selectMonth(1);

    // then
    expect(underTest.selectedMonthIndex).toBe(1);
  });

  it("Method resetConversionStatusSelector SHOULD reset conversion status selector", () => {
    // given
    underTest.isPendingAndApprovedForMerchantPayment = false;
    underTest.isMerchantPaymentApproved = false;
    underTest.initConditions();

    // when
    underTest.resetConversionStatusSelector();

    // then
    expect(underTest.conversionStatuses).toBeDefined();
  });

});
