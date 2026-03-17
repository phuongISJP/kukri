import { TestBed, inject } from "@angular/core/testing";
import { of, Subject, throwError } from "rxjs";
import { ActivatedRoute } from "@angular/router";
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
import { DailyDeviceReportComponent } from "../../../../../../app/dashboard/sites/reports/device-report/daily-device-report/daily-device-report.component";
import { TranslateService } from "@ngx-translate/core";

class MockActivatedRoute {
  params = of({});
}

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
}

class MockMomentService {
  getDateDaysBefore(days: number): string {
    return "2024-01-01";
  }
  getDateToday(): string {
    return "2024-01-31";
  }
  getStartDateOfMonth(month: string): string {
    return "2024-01-01";
  }
  getEndDateOfMonthByGivenDate(date: string): string {
    return "2024-01-31";
  }
  formatDate(date: any, format?: string): string {
    return format === "MMM DD, YYYY" ? "Jan 01, 2024" : "2024-01-01";
  }
  getMomentDate(date: string): any {
    return date;
  }
  mediumDateFormat: string = "MMM DD, YYYY";
}

class MockChartJsService {
  generateTimeSeriesLineChart(): any {
    return { type: "line", data: { datasets: [] }, options: {} };
  }
  createChartOptions(): any {
    return { type: "line", data: { datasets: [] }, options: {} };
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
  getDailyDeviceReport(): any {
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

function createMockDailyDeviceReport(overrides: any = {}): any {
  return {
    date: "2024-01-01",
    report: [
      { deviceType: "desktop", impressions: 100, clicks: 10, conversions: 1, reward: 500 },
      { deviceType: "mobile", impressions: 200, clicks: 20, conversions: 2, reward: 1000 },
    ],
    ...overrides,
  };
}

describe("DailyDeviceReportComponent", () => {
  let underTest: DailyDeviceReportComponent;
  const mockActivatedRoute = new MockActivatedRoute();
  const mockCreativeService = new MockCreativeService();
  const mockSiteService = new MockSiteService();
  const mockCampaignService = new MockCampaignService();
  const mockDateRangePickerService = new MockDateRangePickerService();
  const mockMomentService = new MockMomentService();
  const mockChartJsService = new MockChartJsService();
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
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: CreativeService, useValue: mockCreativeService },
        { provide: SiteService, useValue: mockSiteService },
        { provide: CampaignService, useValue: mockCampaignService },
        { provide: DateRangePickerService, useValue: mockDateRangePickerService },
        { provide: MomentService, useValue: mockMomentService },
        { provide: ChartJsService, useValue: mockChartJsService },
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
        ActivatedRoute,
        CreativeService,
        SiteService,
        CampaignService,
        DateRangePickerService,
        MomentService,
        ChartJsService,
        TranslateService,
        GoogleChartsService,
        ReportService,
        LocalizationService,
        FileService,
        CountryService,
        PublisherAccountService,
      ],
      (
        activatedRoute: ActivatedRoute,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        chartJsService: ChartJsService,
        translateService: TranslateService,
        googleChartsService: GoogleChartsService,
        reportService: ReportService,
        localizationService: LocalizationService,
        fileService: FileService,
        countryService: CountryService,
        publisherAccountService: PublisherAccountService,
      ) => {
        underTest = new DailyDeviceReportComponent(
          activatedRoute as any,
          creativeService,
          siteService,
          campaignService,
          dateRangePickerService,
          momentService,
          chartJsService,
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

  it("Method constructor SHOULD set default chart series name", () => {
    // given

    // when

    // then
    expect(underTest.chartSeriesName).toBeDefined();
  });

  it("Method initConditions SHOULD initialize conditions with date range", () => {
    // given

    // when
    underTest.initConditions();

    // then
    expect(underTest.conditions).toBeDefined();
    expect(underTest.conditions.fromDate).toBeDefined();
    expect(underTest.conditions.toDate).toBeDefined();
  });

  it("Method showReport SHOULD fetch daily device report from service", () => {
    // given
    const reports = [
      createMockDailyDeviceReport({ date: "2024-01-01" }),
      createMockDailyDeviceReport({ date: "2024-01-02" }),
    ];
    spyOn(mockReportService, "getDailyDeviceReport").and.returnValue(
      of(reports),
    );
    underTest.initConditions();
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(mockReportService.getDailyDeviceReport).toHaveBeenCalled();
    expect(underTest.report.length).toBe(2);
    expect(underTest.isFindingReport).toBe(false);
  });

  it("Method showReport SHOULD handle empty report", () => {
    // given
    spyOn(mockReportService, "getDailyDeviceReport").and.returnValue(of([]));
    underTest.initConditions();
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(underTest.isFindingReport).toBe(false);
  });

  it("Method showReport SHOULD handle error from service", () => {
    // given
    spyOn(mockReportService, "getDailyDeviceReport").and.returnValue(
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
    spyOn(mockReportService, "getDailyDeviceReport").and.returnValue(of([]));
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
      createMockDailyDeviceReport({ date: "2024-01-01" }),
      createMockDailyDeviceReport({ date: "2024-01-02" }),
      createMockDailyDeviceReport({ date: "2024-01-03" }),
    ];
    underTest.currentPage = 1;
    underTest.currentPageSize = 2;

    // when
    underTest.drawTable();

    // then
    expect(underTest.tableData.length).toBe(2);
    expect(underTest.allItemsCount).toBe(3);
  });

  it("Method drawTable SHOULD set selectedDateIndex and selectedDateData when data exists", () => {
    // given
    underTest.report = [
      createMockDailyDeviceReport({ date: "2024-01-01" }),
    ];
    underTest.currentPage = 1;
    underTest.currentPageSize = 10;

    // when
    underTest.drawTable();

    // then
    expect(underTest.selectedDateIndex).toBe(0);
    expect(underTest.selectedDateData).toBeDefined();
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

  it("Method drawLineChart SHOULD not draw chart when report is empty", () => {
    // given
    underTest.report = [];

    // when
    underTest.drawLineChart();

    // then
    expect(underTest.chartOptions).toBeFalsy();
  });

  it("Method drawLineChart SHOULD draw line chart when report has data", () => {
    // given
    underTest.report = [createMockDailyDeviceReport()];
    underTest.chartSeriesName = "impressions";

    // when
    underTest.drawLineChart();

    // then
    expect(underTest.chartOptions).toBeDefined();
  });

  it("Method onChartSeriesChanged SHOULD update chart series name", () => {
    // given
    underTest.chartSeriesName = "impressions";
    underTest.report = [createMockDailyDeviceReport()];

    // when
    underTest.onChartSeriesChanged("conversions");

    // then
    expect(underTest.chartSeriesName).toBe("conversions");
  });

  it("Method onPageChanged SHOULD update current page and redraw table", () => {
    // given
    underTest.initConditions();
    underTest.report = [createMockDailyDeviceReport()];

    // when
    underTest.onPageChanged(2);

    // then
    expect(underTest.currentPage).toBe(2);
    expect(underTest.conditions.page).toBe(2);
  });

  it("Method onPageSizeChanged SHOULD update page size and reset to page 1", () => {
    // given
    underTest.initConditions();
    underTest.report = [createMockDailyDeviceReport()];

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
    underTest.report = [createMockDailyDeviceReport()];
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

  it("Method selectDate SHOULD update selected date index and data", () => {
    // given
    underTest.report = [
      createMockDailyDeviceReport({ date: "2024-01-01" }),
      createMockDailyDeviceReport({ date: "2024-01-02" }),
    ];
    underTest.currentPage = 1;
    underTest.currentPageSize = 10;
    underTest.drawTable();

    // when
    underTest.selectDate(1);

    // then
    expect(underTest.selectedDateIndex).toBe(1);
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
