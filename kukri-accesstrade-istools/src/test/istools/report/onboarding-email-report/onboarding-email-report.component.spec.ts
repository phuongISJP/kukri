import { inject, TestBed } from "@angular/core/testing";
import { Observable, of, throwError } from "rxjs";
import {
    CampaignService,
    CategoryService,
    CheckboxFilterPipe,
    CheckboxService,
    OnboardingEmailReport,
    OnboardingEmailReportComponent,
    OnboardingEmailReportConditions,
    onboardingEmailReportTableColumnNames,
    DateRangePickerService,
    FileService,
    GoogleChartsService,
    GoogleTableOptions,
    ItemValuesPipe,
    LocalizationService,
    MerchantAccountService,
    MomentService,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService,
    EmailService,
    PermissionService,
    notSelectedItem,
    maxOneYearPeriod,
    EmailType,
} from "../../../../app";
import { Response, ResponseOptions } from "@angular/http";
import { CountryService } from "../../../../app/shared/services/common/country.service";

class MockDateRangePickerService {
};

class MockMomentService {
    getDateDaysBefore( numberOfDaysBefore: number ): string {
        return "";
    }
    getDateToday(): string {
        return "";
    }
};

class MockLocalizationService {
};

class MockFileService {
};

class MockCheckboxService {
};

class MockCheckboxFilterPipe {
};

class MockItemValuesPipe {
};

class MockMerchantAccountService {
};

class MockPublisherAccountService {
};

class MockCampaignService {
};

class MockSiteService {
};

class MockGoogleChartsService {
    getTableOptions( report: any[], columnNames: string[], isPeriodComparison = false ): GoogleTableOptions {
        return null;
    }
};

class MockCategoryService {
};

class MockPublisherAgencyService {
};

class MockCountryService {
};

class MockEmailService {

};

class MockReportService {
    getOnboardingEmailReport( conditions: OnboardingEmailReportConditions, zoneId: string ): Observable<OnboardingEmailReport[]> {
        return null;
    }
};

class MockPermissionService {

};

describe( "OnboardingEmailReportComponent Test", () => {
    let underTest: OnboardingEmailReportComponent;
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockMomentService = new MockMomentService();
    const mockLocalizationService = new MockLocalizationService();
    const mockFileService = new MockFileService();
    const mockCheckboxService = new MockCheckboxService();
    const mockCheckboxFilterPipe = new MockCheckboxFilterPipe();
    const mockItemValuesPipe = new MockItemValuesPipe();
    const mockMerchantAccountService = new MockMerchantAccountService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockGoogleChartsService = new MockGoogleChartsService();
    const mockCategoryService = new MockCategoryService();
    const mockPublisherAgencyService = new MockPublisherAgencyService();
    const mockCountryService = new MockCountryService();
    const mockReportService = new MockReportService();
    const mockEmailService = new MockEmailService();
    const mockPermissionService = new MockPermissionService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: FileService, useValue: mockFileService },
                { provide: CheckboxService, useValue: mockCheckboxService },
                { provide: CheckboxFilterPipe, useValue: mockCheckboxFilterPipe },
                { provide: ItemValuesPipe, useValue: mockItemValuesPipe },
                { provide: MerchantAccountService, useValue: mockMerchantAccountService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: ReportService, useValue: mockReportService },
                { provide: GoogleChartsService, useValue: mockGoogleChartsService },
                { provide: CategoryService, useValue: mockCategoryService },
                { provide: PublisherAgencyService, useValue: mockPublisherAgencyService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: EmailService, useValue: mockEmailService },
                { provide: PermissionService, useValue: mockPermissionService },
            ]
        });
    });

    beforeEach( inject( [DateRangePickerService, MomentService, LocalizationService,
        FileService, CheckboxService, CheckboxFilterPipe, ItemValuesPipe,
        MerchantAccountService, PublisherAccountService,
        CampaignService, SiteService, ReportService, GoogleChartsService,
        CategoryService, CountryService, PermissionService],
        ( dateRangePickerService: DateRangePickerService,
            momentService: MomentService,
            localizationService: LocalizationService,
            fileService: FileService,
            checkboxService: CheckboxService,
            checkboxFilterPipe: CheckboxFilterPipe,
            itemValuesPipe: ItemValuesPipe,
            merchantAccountService: MerchantAccountService,
            publisherAccountService: PublisherAccountService,
            campaignService: CampaignService,
            siteService: SiteService,
            reportService: ReportService,
            googleChartsService: GoogleChartsService,
            categoryService: CategoryService,
            publisherAgencyService: PublisherAgencyService,
            countryService: CountryService,
            emailService: EmailService,
            permissionService: PermissionService) => {
            underTest = new OnboardingEmailReportComponent( dateRangePickerService, momentService,
                localizationService, fileService, checkboxService, checkboxFilterPipe,
                itemValuesPipe, merchantAccountService, publisherAccountService,
                campaignService, siteService, reportService, googleChartsService,
                categoryService, publisherAgencyService, countryService, emailService, permissionService );
        }) );

    it( "Method ngOnInit SHOULD call correct methods WHEN called", () => {
        // given
        const fromDate = "fromDate";
        const toDate = "toDate";
        underTest.conditions = new OnboardingEmailReportConditions( fromDate, toDate );
        spyOn( underTest, "getActiveCountriesAndSetDefaultSelectedCountryCode" ).and.stub();
        spyOn( underTest, "initConditions" ).and.stub();
        spyOn( underTest, "initDateRangePicker" ).and.stub();
        spyOn( underTest, "loadPublisherAgency" ).and.stub();
        spyOn( underTest, 'enablePublisherType' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getActiveCountriesAndSetDefaultSelectedCountryCode ).toHaveBeenCalled();
        expect( underTest.initConditions ).toHaveBeenCalled();
        expect( underTest.initDateRangePicker ).toHaveBeenCalledWith( fromDate, toDate, maxOneYearPeriod );
        expect( underTest.loadPublisherAgency ).toHaveBeenCalled();
        expect( underTest.selectedPublisherAgency ).toBe( notSelectedItem );
        expect( underTest.enablePublisherType ).toHaveBeenCalled();
    });

    it( "Method initConditions SHOULD set correct conditions WHEN called", () => {
        // given
        const fromDate = "fromDate";
        const toDate = "toDate";
        spyOn( mockMomentService, "getDateDaysBefore" ).and.returnValue( fromDate );
        spyOn( mockMomentService, "getDateToday" ).and.returnValue( toDate );

        // when
        underTest.initConditions();

        // then
        expect( underTest.conditions ).toEqual( new OnboardingEmailReportConditions( fromDate, toDate ) );
    });

    it( "Method showReport SHOULD set correct data WHEN not occurred error", () => {
        // given
        const countryCode: string = "SG";
        const fromDate = "fromDate";
        const toDate = "toDate";
        const zoneId = "Asia/Singapore";
        underTest.conditions = new OnboardingEmailReportConditions( fromDate, toDate );
        underTest.selectedCountryCode = countryCode;
        const reportData: OnboardingEmailReport[] = [
            new OnboardingEmailReport("", 1, 1, 1, 1, 1)
        ];
        spyOn( mockReportService, "getOnboardingEmailReport" ).and.returnValue( of( reportData ) );
        spyOn( underTest, "findZoneId" ).and.returnValue( zoneId );
        spyOn( underTest, "drawTable" ).and.stub();
        spyOn( underTest, "convertEmailTypeName" ).and.returnValue( reportData );

        // when
        underTest.showReport();

        // then
        expect( underTest.reportData ).toBe( reportData );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.drawTable ).toHaveBeenCalled();
        expect( underTest.convertEmailTypeName ).toHaveBeenCalledWith( reportData );
    });

    it( "Method showReport SHOULD not call draw table WHEN occurred error", () => {
        // given
        const countryCode: string = "SG";
        const fromDate = "fromDate";
        const toDate = "toDate";
        const zoneId = "Asia/Singapore";
        const error = new Error();
        underTest.conditions = new OnboardingEmailReportConditions( fromDate, toDate );
        underTest.selectedCountryCode = countryCode;
        spyOn( mockReportService, "getOnboardingEmailReport" ).and.returnValue( throwError( error ) );
        spyOn( underTest, "findZoneId" ).and.returnValue( zoneId );
        spyOn( underTest, "drawTable" ).and.stub();
        spyOn( underTest, "processError" ).and.stub();
        spyOn( underTest, "convertEmailTypeName" ).and.stub();

        // when
        underTest.showReport();

        // then
        expect( underTest.reportData ).toEqual( [] );
        expect( underTest.drawTable ).not.toHaveBeenCalled();
        expect( underTest.processError ).toHaveBeenCalledWith( error );
        expect( underTest.convertEmailTypeName ).not.toHaveBeenCalled();
    });

    it( "Method convertEmailTypeName SHOULD return correct data with type name WHEN called", () => {
        // given
        const tableOptions: GoogleTableOptions = new GoogleTableOptions();
        const reportData: OnboardingEmailReport[] = [
            new OnboardingEmailReport("PUBLISHER_ONBOARDING_WELCOME", 0, 0, 0, 0, 0),
            new OnboardingEmailReport("PUBLISHER_ONBOARDING_DAY1", 1, 1, 1, 1, 1),
            new OnboardingEmailReport("PUBLISHER_ONBOARDING_DAY2", 2, 2, 2, 2, 2),
            new OnboardingEmailReport("PUBLISHER_ONBOARDING_DAY3", 3, 3, 3, 3, 3),
            new OnboardingEmailReport("PUBLISHER_ONBOARDING_DAY4", 4, 4, 4, 4, 4),
            new OnboardingEmailReport("PUBLISHER_ONBOARDING_DAY5", 5, 5, 5, 5, 5),
            new OnboardingEmailReport("PUBLISHER_ONBOARDING_DAY6", 6, 6, 6, 6, 6),
            new OnboardingEmailReport("PUBLISHER_ONBOARDING_DAY7", 7, 7, 7, 7, 7),
        ];

        // when
        const actual = underTest.convertEmailTypeName( reportData );

        // then
        expect(actual).not.toBeNull();
        expect(actual.length).toBe(8);
        expect(actual[0]).toEqual(new OnboardingEmailReport("Welcome", 0, 0, 0, 0, 0));
        expect(actual[1]).toEqual(new OnboardingEmailReport("Day 1", 1, 1, 1, 1, 1));
        expect(actual[2]).toEqual(new OnboardingEmailReport("Day 2", 2, 2, 2, 2, 2));
        expect(actual[3]).toEqual(new OnboardingEmailReport("Day 3", 3, 3, 3, 3, 3));
        expect(actual[4]).toEqual(new OnboardingEmailReport("Day 4", 4, 4, 4, 4, 4));
        expect(actual[5]).toEqual(new OnboardingEmailReport("Day 5", 5, 5, 5, 5, 5));
        expect(actual[6]).toEqual(new OnboardingEmailReport("Day 6", 6, 6, 6, 6, 6));
        expect(actual[7]).toEqual(new OnboardingEmailReport("Day 7", 7, 7, 7, 7, 7));
    });

    it( "Method drawTable SHOULD set correct table options WHEN called", () => {
        // given
        const tableOptions: GoogleTableOptions = new GoogleTableOptions();
        tableOptions.options = {};
        const reportData: OnboardingEmailReport[] = [
            new OnboardingEmailReport("", 1, 1, 1, 1, 1)
        ];
        underTest.reportData = reportData;
        spyOn( mockGoogleChartsService, "getTableOptions" ).and.returnValue( tableOptions );

        // when
        underTest.drawTable();

        // then
        expect( mockGoogleChartsService.getTableOptions ).toHaveBeenCalledWith( reportData, onboardingEmailReportTableColumnNames);
        expect( underTest.tableOptions ).toBe( tableOptions );
        expect( underTest.tableOptions.options.cssClassNames ).toEqual( { 'tableCell': 'text-center' });
    });

    afterEach(() => {
        TestBed.resetTestingModule();
    });
});
