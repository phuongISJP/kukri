import { TestBed, inject } from "@angular/core/testing";
import { of } from "rxjs";
import {
  CampaignService,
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
} from "../../../../app/shared";
import { MonthBasedReportComponent } from "../../../../app/dashboard/sites/reports/month-based-report.component";

class MockCreativeService {
  listCreativeSummaries(): any {
    return of([]);
  }
}

class MockSiteService {
  getCurrentSiteId(): number {
    return 1;
  }
}

class MockCampaignService {
  listAffiliatedRejectedProhibitedCampaignsName(): any {
    return of([]);
  }
}

class MockDateRangePickerService {
  generateOptions(): any {
    return { options: {}, range: "" };
  }
  getDateRanges(): any {
    return {};
  }
  generateMonthRangePickerOptions(): any {
    return { options: {}, range: "" };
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
    return "2024-01";
  }
  getMomentDate(date: string): any {
    return date;
  }
  mediumDateFormat: string = "MMM DD, YYYY";
  longMonthFormat: string = "MMM YYYY";
}

class MockGoogleChartsService {
  createComparisonReportDataTable(): any[] {
    return [];
  }
  createComparisonReportForDownloadingFromDataTable(): any[] {
    return [];
  }
}

class MockReportService {}

class MockLocalizationService {
  localize(key: string): any {
    return of(key);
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
    return of(false);
  }
  isMerchantPaymentApprovedEnable(): any {
    return of(false);
  }
  getZoneId(): any {
    return of("Asia/Ho_Chi_Minh");
  }
}

class MockPublisherAccountService {
  getCurrency(): any {
    return of("VND");
  }
  getEmail(): any {
    return of("test@test.com");
  }
}

describe("MonthBasedReportComponent", () => {
  let underTest: MonthBasedReportComponent;
  const mockCreativeService = new MockCreativeService();
  const mockSiteService = new MockSiteService();
  const mockCampaignService = new MockCampaignService();
  const mockDateRangePickerService = new MockDateRangePickerService();
  const mockMomentService = new MockMomentService();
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
        {
          provide: DateRangePickerService,
          useValue: mockDateRangePickerService,
        },
        { provide: MomentService, useValue: mockMomentService },
        { provide: GoogleChartsService, useValue: mockGoogleChartsService },
        { provide: ReportService, useValue: mockReportService },
        { provide: LocalizationService, useValue: mockLocalizationService },
        { provide: FileService, useValue: mockFileService },
        { provide: CountryService, useValue: mockCountryService },
        {
          provide: PublisherAccountService,
          useValue: mockPublisherAccountService,
        },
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
        googleChartsService: GoogleChartsService,
        reportService: ReportService,
        localizationService: LocalizationService,
        fileService: FileService,
        countryService: CountryService,
        publisherAccountService: PublisherAccountService,
      ) => {
        underTest = new MonthBasedReportComponent(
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
      },
    ),
  );

  it("SHOULD create component instance", () => {
    // given

    // when

    // then
    expect(underTest).toBeDefined();
  });

  it("Method initMonthRangePicker SHOULD initialize month range picker with given months", () => {
    // given
    spyOn(
      mockDateRangePickerService,
      "generateMonthRangePickerOptions",
    ).and.returnValue({ options: { locale: {} }, range: "Jan - Dec" });

    // when
    underTest.initMonthRangePicker("2024-01", "2024-12");

    // then
    expect(
      mockDateRangePickerService.generateMonthRangePickerOptions,
    ).toHaveBeenCalled();
  });

  it("Method initComparisonMonthRangePicker SHOULD initialize comparison month range picker", () => {
    // given
    spyOn(
      mockDateRangePickerService,
      "generateMonthRangePickerOptions",
    ).and.returnValue({ options: { locale: {} }, range: "Jan - Jun" });

    // when
    underTest.initComparisonMonthRangePicker("2023-01", "2023-06");

    // then
    expect(
      mockDateRangePickerService.generateMonthRangePickerOptions,
    ).toHaveBeenCalled();
  });

  it("Method onMonthRangeSelected SHOULD update conditions from and to month on selection", () => {
    // given
    underTest.conditions = { fromMonth: "", toMonth: "" } as any;
    spyOn(mockMomentService, "formatMonth").and.returnValues(
      "2024-01",
      "2024-06",
    );
    const momentRange = { startDate: "2024-01-01", endDate: "2024-06-30" };

    // when
    underTest.onMonthRangeSelected(momentRange);

    // then
    expect(underTest.conditions.fromMonth).toBe("2024-01");
    expect(underTest.conditions.toMonth).toBe("2024-06");
  });

  it("Method onCompareMonthRangeSelected SHOULD update comparison month range in conditions", () => {
    // given
    underTest.conditions = {
      compareFromMonth: "",
      compareToMonth: "",
    } as any;
    spyOn(mockMomentService, "formatMonth").and.returnValues(
      "2023-01",
      "2023-06",
    );
    const momentRange = { startDate: "2023-01-01", endDate: "2023-06-30" };

    // when
    underTest.onCompareMonthRangeSelected(momentRange);

    // then
    expect(underTest.conditions.compareFromMonth).toBe("2023-01");
    expect(underTest.conditions.compareToMonth).toBe("2023-06");
  });

  it("SHOULD inherit tablePageSizes from BaseReportComponent", () => {
    // given

    // when

    // then
    expect(underTest.tablePageSizes).toBeDefined();
    expect(underTest.tablePageSizes.length).toBeGreaterThan(0);
  });

  it("SHOULD inherit conversionStatus from BaseReportComponent", () => {
    // given

    // when

    // then
    expect(underTest.conversionStatus).toBeDefined();
  });
});
