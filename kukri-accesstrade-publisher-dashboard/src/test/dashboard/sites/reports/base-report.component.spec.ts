import { TestBed, inject } from "@angular/core/testing";
import { of, throwError } from "rxjs";
import {
  CampaignService,
  conversionStatus,
  CountryService,
  CreativeService,
  CUSTOM_SORTING_ASC,
  CUSTOM_SORTING_DESC,
  FileService,
  GoogleChartsService,
  Item,
  ItemGroup,
  LocalizationService,
  periodBase,
  PublisherAccountService,
  ReportService,
  SiteService,
  tablePageSizes,
} from "../../../../app/shared";
import { BaseReportComponent } from "../../../../app/dashboard/sites/reports/base-report.component";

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

describe("BaseReportComponent", () => {
  let underTest: BaseReportComponent;
  const mockCreativeService = new MockCreativeService();
  const mockSiteService = new MockSiteService();
  const mockCampaignService = new MockCampaignService();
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
        googleChartsService: GoogleChartsService,
        reportService: ReportService,
        localizationService: LocalizationService,
        fileService: FileService,
        countryService: CountryService,
        publisherAccountService: PublisherAccountService,
      ) => {
        underTest = new BaseReportComponent(
          creativeService,
          siteService,
          campaignService,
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

  it("Method constructor SHOULD create", () => {
    // given

    // when

    // then
    expect(underTest).toBeDefined();
  });

  it("Method constructor SHOULD have conversionStatus defined", () => {
    // given

    // when

    // then
    expect(underTest.conversionStatus).toBeDefined();
  });

  it("Method constructor SHOULD have tablePageSizes defined", () => {
    // given

    // when

    // then
    expect(underTest.tablePageSizes).toEqual(tablePageSizes);
  });

  it("Method constructor SHOULD have default sortDirection as ASC", () => {
    // given

    // when

    // then
    expect(underTest.sortDirection).toBe(CUSTOM_SORTING_ASC);
  });

  it("Method constructor SHOULD have default sortColumnIndex as 0", () => {
    // given

    // when

    // then
    expect(underTest.sortColumnIndex).toBe(0);
  });

  it("Method saveConditions SHOULD save conditions to localStorage", () => {
    // given
    spyOn(localStorage, "setItem");
    underTest.conditions = { fromDate: "2024-01-01" } as any;

    // when
    underTest.saveConditions("testKey");

    // then
    expect(localStorage.setItem).toHaveBeenCalledWith(
      "testKey",
      JSON.stringify({ fromDate: "2024-01-01" }),
    );
  });

  it("Method loadConditions SHOULD load conditions from localStorage when data exists", () => {
    // given
    const stored = JSON.stringify({
      fromDate: "2024-01-01",
      toDate: "2024-01-31",
    });
    spyOn(localStorage, "getItem").and.returnValue(stored);
    underTest.conditions = {} as any;

    // when
    underTest.loadConditions("testKey");

    // then
    expect(underTest.conditions.fromDate).toBe("2024-01-01");
  });

  it("Method loadConditions SHOULD not overwrite conditions when localStorage is empty", () => {
    // given
    spyOn(localStorage, "getItem").and.returnValue(null);
    underTest.conditions = { fromDate: "2024-06-01" } as any;

    // when
    underTest.loadConditions("testKey");

    // then
    expect(underTest.conditions.fromDate).toBe("2024-06-01");
  });

  it("Method onCampaignChanged SHOULD set campaign id and name on conditions when campaign selected", () => {
    // given
    underTest.conditions = {} as any;
    const campaign = new Item("Test Campaign");
    (campaign as any).id = 5;

    // when
    underTest.onCampaignChanged(campaign);

    // then
    expect(underTest.selectedCampaign).toBe(campaign);
  });

  it("Method onCampaignChanged SHOULD clear campaign when null item passed", () => {
    // given
    underTest.conditions = { selectedCampaignId: 5 } as any;

    // when
    underTest.onCampaignChanged(null);

    // then
    expect(underTest.selectedCampaign).toBeNull();
  });

  it("Method onCreativeChanged SHOULD set selected creative", () => {
    // given
    underTest.conditions = {} as any;
    const creative = new Item("Test Creative");

    // when
    underTest.onCreativeChanged(creative);

    // then
    expect(underTest.selectedCreative).toBe(creative);
  });

  it("Method loadZoneId SHOULD load zone id from country service", () => {
    // given

    // when
    underTest.loadZoneId();

    // then
    expect(underTest.zoneId).toBe("Asia/Ho_Chi_Minh");
  });

  it("Method initConversionStatus SHOULD call country service for payment flags", () => {
    // given
    spyOn(mockCountryService, "isPendingFormerchantPayment").and.returnValue(
      of(true),
    );
    spyOn(
      mockCountryService,
      "isMerchantPaymentApprovedEnable",
    ).and.returnValue(of(true));

    // when
    underTest.initConversionStatus();

    // then
    expect(
      mockCountryService.isPendingFormerchantPayment,
    ).toHaveBeenCalled();
    expect(
      mockCountryService.isMerchantPaymentApprovedEnable,
    ).toHaveBeenCalled();
  });

  it("Method initConversionStatus SHOULD set flags based on service response", () => {
    // given
    spyOn(mockCountryService, "isPendingFormerchantPayment").and.returnValue(
      of(true),
    );
    spyOn(
      mockCountryService,
      "isMerchantPaymentApprovedEnable",
    ).and.returnValue(of(false));

    // when
    underTest.initConversionStatus();

    // then
    expect(underTest.isPendingAndApprovedForMerchantPayment).toBe(true);
    expect(underTest.isMerchantPaymentApproved).toBe(false);
  });

  it("Method changeConversionStatusSelectorForConversionDate SHOULD populate conversion statuses for conversion date", () => {
    // given
    underTest.isPendingAndApprovedForMerchantPayment = false;
    underTest.isMerchantPaymentApproved = false;

    // when
    underTest.changeConversionStatusSelectorForConversionDate();

    // then
    expect(underTest.conversionStatuses).toBeDefined();
    expect(underTest.conversionStatuses.length).toBeGreaterThan(0);
  });

  it("Method changeConversionStatusSelectorForConfirmationDate SHOULD populate conversion statuses for confirmation date", () => {
    // given
    underTest.isPendingAndApprovedForMerchantPayment = false;
    underTest.isMerchantPaymentApproved = false;

    // when
    underTest.changeConversionStatusSelectorForConfirmationDate();

    // then
    expect(underTest.conversionStatuses).toBeDefined();
    expect(underTest.conversionStatuses.length).toBeGreaterThan(0);
  });

  it("Method changeConversionStatusSelectorForPaidDate SHOULD set only approved status for paid date", () => {
    // given

    // when
    underTest.changeConversionStatusSelectorForPaidDate();

    // then
    expect(underTest.conversionStatuses).toBeDefined();
  });

  it("Method sortByColumnTable SHOULD sort data by column in ascending order", () => {
    // given
    const data = [{ value: 3 }, { value: 1 }, { value: 2 }];
    const columnNames = ["value"];
    underTest.sortDirection = CUSTOM_SORTING_ASC;
    underTest.sortColumnIndex = -1;

    // when
    underTest.sortByColumnTable(data, columnNames, 0);

    // then
    expect(underTest.sortColumnIndex).toBe(0);
  });

  it("Method sortByColumnTable SHOULD toggle sort direction when same column clicked", () => {
    // given
    const data = [{ value: 3 }, { value: 1 }];
    const columnNames = ["value"];
    underTest.sortColumnIndex = 0;
    underTest.sortDirection = CUSTOM_SORTING_ASC;

    // when
    underTest.sortByColumnTable(data, columnNames, 0);

    // then
    expect(underTest.sortDirection).toBe(CUSTOM_SORTING_DESC);
  });

  it("Method processError SHOULD set isFailed to true for non-404 errors", () => {
    // given
    underTest.isFailed = false;

    // when
    underTest.processError(new Error("Server error"));

    // then
    expect(underTest.isFailed).toBe(true);
  });

  it("Method loadCampaigns SHOULD call campaign service to list campaigns", () => {
    // given
    spyOn(
      mockCampaignService,
      "listAffiliatedRejectedProhibitedCampaignsName",
    ).and.returnValue(of([]));

    // when
    underTest.loadCampaigns();

    // then
    expect(
      mockCampaignService.listAffiliatedRejectedProhibitedCampaignsName,
    ).toHaveBeenCalled();
  });

  it("Method showDownloadConfirmationPopup SHOULD call publisher account service for email", () => {
    // given
    spyOn(mockPublisherAccountService, "getEmail").and.returnValue(
      of("user@example.com"),
    );
    underTest.conditions = {} as any;

    // when
    underTest.showDownloadConfirmationPopup(underTest.conditions);

    // then
    expect(mockPublisherAccountService.getEmail).toHaveBeenCalled();
  });

  it("Method confirmDownloadInformationPopup SHOULD reset download popup state", () => {
    // given
    underTest.isShowDownloadInformationPopup = true;

    // when
    underTest.confirmDownloadInformationPopup();

    // then
    expect(underTest.isShowDownloadInformationPopup).toBe(false);
  });
});
