import { inject, TestBed } from '@angular/core/testing';
import { Observable } from 'rxjs';
import {
    BaseReportComponent,
    CampaignReport,
    CampaignReportConditions,
    CampaignService,
    CategoryService,
    Checkbox,
    CheckboxService,
    CountryService,
    FileService,
    GoogleChartsService,
    GoogleTableOptions,
    LocalizationService,
    MerchantAccountService,
    PermissionService,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService
} from '../../../app';

class MockLocalizationService {
    localize(): string {
        return "";
    }
};

class MockFileService {
    downloadCSVFile( data: (string[][] | {}), fileName: string ): void {
    }
};

class MockCheckboxService {
    initCheckboxes( array: string[] ): Checkbox[] {
        return null;
    }
};


class MockMerchantAccountService {

};

class MockPublisherAccountService {

};

class MockCampaignService {

};

class MockSiteService {

};

class MockReportService {
    getCampaignReport( conditions: CampaignReportConditions, selectedStatuses: Checkbox[] ): Observable<CampaignReport[]> {
        return Observable.of( null )
    };
};

class MockGoogleChartsService {
    getTableOptions( report: any[], columnNames: string[], isPeriodComparison: boolean = false ): GoogleTableOptions {
        return null;
    }
};

class MockCategoryService {

};

class MockPublisherAgencyService {

};

class MockPermissionService {

    isAllCountryDataAccessPermitted(): Observable<any> {
        return Observable.of( true );
    }
}

class MockCountryService {
    getCountries() {
    }
}

const country = Observable.of( [ { code: "ID", name: "Indonesia" }, { code: "MY", name: "Malaysia" } ] );

describe( 'CampaignReportComponent Test', () => {
    let underTest: BaseReportComponent;
    const mockLocalizationService = new MockLocalizationService();
    const mockFileService = new MockFileService();
    const mockCheckboxService = new MockCheckboxService();
    const mockMerchantAccountService = new MockMerchantAccountService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockReportService = new MockReportService();
    const mockGoogleChartsService = new MockGoogleChartsService();
    const mockCategoryService = new MockCategoryService();
    const mockPublisherAgencyService = new MockPublisherAgencyService();
    const mockPermissionService = new MockPermissionService();
    const mockCountryService = new MockCountryService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: FileService, useValue: mockFileService },
                { provide: CheckboxService, useValue: mockCheckboxService },
                { provide: MerchantAccountService, useValue: mockMerchantAccountService },
                {
                    provide: PublisherAccountService,
                    useValue: mockPublisherAccountService
                },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: ReportService, useValue: mockReportService },
                { provide: GoogleChartsService, useValue: mockGoogleChartsService },
                { provide: CategoryService, useValue: mockCategoryService },
                { provide: PublisherAgencyService, useValue: mockPublisherAgencyService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: CountryService, useValue: mockCountryService },
            ]
        } );
    } );

    beforeEach( inject( [ LocalizationService,
            FileService, CheckboxService,
            MerchantAccountService, PublisherAccountService,
            CampaignService, SiteService, ReportService, GoogleChartsService,
            CategoryService, PublisherAgencyService, PermissionService, CountryService ],
        ( localizationService: LocalizationService,
          fileService: FileService,
          checkboxService: CheckboxService,
          merchantAccountService: MerchantAccountService,
          publisherAccountService: PublisherAccountService,
          campaignService: CampaignService,
          siteService: SiteService,
          reportService: ReportService,
          googleChartsService: GoogleChartsService,
          categoryService: CategoryService,
          publisherAgencyService: PublisherAgencyService,
          permissionService: PermissionService,
          countryService: CountryService) => {
            underTest = new BaseReportComponent( localizationService, fileService, merchantAccountService,
                publisherAccountService, campaignService, siteService, reportService, googleChartsService,
                categoryService, checkboxService, publisherAgencyService, permissionService, countryService );
        } ) );

    it( "Method checkAllCountryDataAccessPermitted SHOULD set correct values for some variables WHEN staff has global data access permission", () => {
        // when

        spyOn( mockCountryService, "getCountries" ).and.returnValue( country );
        spyOn( mockPermissionService, 'isAllCountryDataAccessPermitted' ).and.returnValue( Observable.of( true ) );
        underTest.checkAllCountryDataAccessPermitted();

        // then
        expect( mockCountryService.getCountries ).toHaveBeenCalledTimes( 1 );
        expect( mockPermissionService.isAllCountryDataAccessPermitted ).toHaveBeenCalledTimes( 1 );
        expect( underTest.isAllCountryDataAccessPermitted ).toBe( true );
        expect( underTest.selectedCountryCode ).toBe( "ID" );
    } );

    it( "Method checkAllCountryDataAccessPermitted SHOULD set correct values for some variables WHEN staff does not have global data access permission", () => {
        // given
        spyOn( mockCountryService, "getCountries" ).and.returnValue( country );
        spyOn( mockPermissionService, 'isAllCountryDataAccessPermitted' ).and.returnValue( Observable.of( false ) );

        // when
        underTest.checkAllCountryDataAccessPermitted();

        // then
        expect( mockCountryService.getCountries ).toHaveBeenCalledTimes( 1 );
        expect( mockPermissionService.isAllCountryDataAccessPermitted ).toHaveBeenCalledTimes( 1 );
        expect( underTest.isAllCountryDataAccessPermitted ).toBe( false );
        expect( underTest.selectedCountryCode ).toBe( "" );
    } );

    it( "Method checkAllCountryDataAccessPermitted SHOULD handle error correctly WHEN error occurs", () => {
        // given
        spyOn( mockCountryService, "getCountries" ).and.returnValue( country );
        spyOn( mockPermissionService, 'isAllCountryDataAccessPermitted' ).and.returnValue( Observable.throw( new Error() ) );

        // when
        underTest.checkAllCountryDataAccessPermitted();

        // then
        expect( mockCountryService.getCountries ).toHaveBeenCalledTimes( 1 );
        expect( mockPermissionService.isAllCountryDataAccessPermitted ).toHaveBeenCalledTimes( 1 );
        expect( underTest.isAllCountryDataAccessPermitted ).toBe( false );
        expect( underTest.selectedCountryCode ).toBe( "" );
    } );
} );