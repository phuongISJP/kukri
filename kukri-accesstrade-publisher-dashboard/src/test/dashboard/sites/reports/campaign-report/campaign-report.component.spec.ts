import { TestBed, inject } from "@angular/core/testing";
import { of, Subject, throwError } from "rxjs";
import {
  CampaignReport,
  CampaignService,
  conversionStatus,
  CountryService,
  CreativeService,
  DateRangePickerService,
  FileService,
  GoogleChartsService,
  Item,
  ItemGroup,
  LocalizationService,
  MomentService,
  periodBase,
  PublisherAccountService,
  ReportService,
  SiteService,
} from "../../../../../app/shared";
import { ChartJsService } from "../../../../../app/shared/services/common/chart-js.service";
import { CampaignReportComponent } from "../../../../../app/dashboard/sites/reports/campaign-report/campaign-report.component";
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
}

class MockMomentService {
  getDateDaysBefore(days: number): string {
    return "2024-01-01";
  }
  getDateToday(): string {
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
  getCampaignReport(): any {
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

function createMockCampaignReport(
  overrides: Partial<CampaignReport> = {},
): CampaignReport {
  return {
    campaignId: 1,
    campaignName: "Test Campaign",
    impressions: 100,
    clicks: 10,
    conversions: 1,
    reward: 500,
    ...overrides,
  } as CampaignReport;
}

describe("CampaignReportComponent", () => {
  let underTest: CampaignReportComponent;
  const mockDateRangePickerService = new MockDateRangePickerService();
  const mockMomentService = new MockMomentService();
  const mockCreativeService = new MockCreativeService();
  const mockSiteService = new MockSiteService();
  const mockCampaignService = new MockCampaignService();
  const mockTranslateService = new MockTranslateService();
  const mockChartJsService = new MockChartJsService();
  const mockGoogleChartsService = new MockGoogleChartsService();
  const mockReportService = new MockReportService();
  const mockLocalizationService = new MockLocalizationService();
  const mockFileService = new MockFileService();
  const mockCountryService = new MockCountryService();
  const mockPublisherAccountService = new MockPublisherAccountService();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: DateRangePickerService, useValue: mockDateRangePickerService },
        { provide: MomentService, useValue: mockMomentService },
        { provide: CreativeService, useValue: mockCreativeService },
        { provide: SiteService, useValue: mockSiteService },
        { provide: CampaignService, useValue: mockCampaignService },
        { provide: TranslateService, useValue: mockTranslateService },
        { provide: ChartJsService, useValue: mockChartJsService },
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
        DateRangePickerService,
        MomentService,
        CreativeService,
        SiteService,
        CampaignService,
        TranslateService,
        ChartJsService,
        GoogleChartsService,
        ReportService,
        LocalizationService,
        FileService,
        CountryService,
        PublisherAccountService,
      ],
      (
        dateRangePickerService: DateRangePickerService,
        momentService: MomentService,
        creativeService: CreativeService,
        siteService: SiteService,
        campaignService: CampaignService,
        translateService: TranslateService,
        chartJsService: ChartJsService,
        googleChartsService: GoogleChartsService,
        reportService: ReportService,
        localizationService: LocalizationService,
        fileService: FileService,
        countryService: CountryService,
        publisherAccountService: PublisherAccountService,
      ) => {
        underTest = new CampaignReportComponent(
          dateRangePickerService,
          momentService,
          creativeService,
          siteService,
          campaignService,
          translateService as any,
          chartJsService,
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

  it("Constructor SHOULD create component instance", () => {
    // given
    // when
    // then
    expect(underTest).toBeDefined();
  });

  it("Constructor SHOULD set default chart series name", () => {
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

  it("Method showReport SHOULD set isFindingReport to false when called", () => {
    // given
    spyOn(mockReportService, "getCampaignReport").and.returnValue(of([]));
    underTest.initConditions();
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(underTest.isFindingReport).toBe(false);
  });

  it("Method showReport SHOULD handle report data from service", () => {
    // given
    const reports = [
      createMockCampaignReport({ campaignId: 1, campaignName: "Campaign A" }),
      createMockCampaignReport({ campaignId: 2, campaignName: "Campaign B" }),
    ];
    spyOn(mockReportService, "getCampaignReport").and.returnValue(
      of(reports),
    );
    underTest.initConditions();
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(underTest.report).toEqual(reports);
    expect(underTest.isFindingReport).toBe(false);
  });

  it("Method showReport SHOULD handle empty report", () => {
    // given
    spyOn(mockReportService, "getCampaignReport").and.returnValue(of([]));
    underTest.initConditions();
    underTest.zoneId = "Asia/Ho_Chi_Minh";

    // when
    underTest.showReport();

    // then
    expect(underTest.isFindingReport).toBe(false);
  });

  it("Method showReport SHOULD handle error from service", () => {
    // given
    spyOn(mockReportService, "getCampaignReport").and.returnValue(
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

  it("Method onChartSeriesChanged SHOULD update chart series name", () => {
    // given
    underTest.chartSeriesName = "impressions";
    underTest.report = [createMockCampaignReport()];

    // when
    underTest.onChartSeriesChanged("conversions");

    // then
    expect(underTest.chartSeriesName).toBe("conversions");
  });

  it("Method onPageChanged SHOULD update current page and redraw table", () => {
    // given
    underTest.initConditions();
    underTest.report = [createMockCampaignReport()];

    // when
    underTest.onPageChanged(2);

    // then
    expect(underTest.currentPage).toBe(2);
    expect(underTest.conditions.page).toBe(2);
  });

  it("Method onPageSizeChanged SHOULD update page size and reset to page 1", () => {
    // given
    underTest.initConditions();
    underTest.report = [createMockCampaignReport()];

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
    expect(underTest.selectedDateType).toBe(dateType);
    expect(underTest.conditions.selectedPeriodBase).toBe(
      periodBase.confirmationDate,
    );
  });

  it("Method onStatusChanged SHOULD update selected conversion status", () => {
    // given
    underTest.initConditions();
    const status = new Item(conversionStatus.approved);

    // when
    underTest.onStatusChanged(status);

    // then
    expect(underTest.selectedConversionStatus).toBe(status);
    expect(underTest.conditions.selectedConversionStatus).toBe(
      conversionStatus.approved,
    );
  });

  it("Method changePendingStatusToAll SHOULD change pending status to all", () => {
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

  it("Method changePendingStatusToAll SHOULD not change status when not pending", () => {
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

  it("Method getSelectedPeriodText SHOULD return translated period text for custom range", () => {
    // given
    underTest.initConditions();

    // when
    const result = underTest.getSelectedPeriodText();

    // then
    expect(result).toBeDefined();
  });

  it("Method drawTable SHOULD slice report data for current page", () => {
    // given
    underTest.report = [
      createMockCampaignReport({ campaignId: 1 }),
      createMockCampaignReport({ campaignId: 2 }),
      createMockCampaignReport({ campaignId: 3 }),
    ];
    underTest.currentPage = 1;
    underTest.currentPageSize = 2;

    // when
    underTest.drawTable();

    // then
    expect(underTest.tableData.length).toBe(2);
    expect(underTest.allItemsCount).toBe(3);
  });

  it("Method onUpdateConditions SHOULD update conditions and change conversion status selector", () => {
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
});
