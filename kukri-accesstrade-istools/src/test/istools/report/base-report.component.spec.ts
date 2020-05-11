import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import {
    BaseReportComponent,
    CampaignService,
    CategoryService,
    CheckboxService,
    CountryService,
    FileService,
    GoogleChartsService,
    Item,
    ItemGroup,
    LocalizationService,
    MerchantAccountService,
    PublisherAccountService,
    PublisherAgencyService,
    ReportService,
    SiteService,
    ReportConditions
} from '../../../app';

class MockLocalizationService {
};

class MockFileService {
};

class MockCheckboxService {
};


class MockMerchantAccountService {
};

class MockPublisherAccountService {

};

class MockCampaignService {
    getCampaigns( keyword: string, countryCode: string ): Item[] {
        return null;
    }
};

class MockSiteService {

};

class MockReportService {
};

class MockGoogleChartsService {
};

class MockCategoryService {
};

class MockPublisherAgencyService {
};

class M {

};

class C extends ReportConditions {

};

class MockCountryService {
    getCountries() {
    }

    getStaffCountryCode() {
    }
}

const countries = [ { code: "ID", name: "Indonesia", zoneId: "Asia/Jakarta" }, { code: "MY", name: "Malaysia", zoneId: "Asia/Kuala_Lumpur" } ];

describe( 'CampaignReportComponent Test', () => {
    let underTest : BaseReportComponent<M, C>;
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
                { provide: CountryService, useValue: mockCountryService },
            ]
        } );
    } );

    beforeEach( inject( [ LocalizationService,
            FileService, CheckboxService,
            MerchantAccountService, PublisherAccountService,
            CampaignService, SiteService, ReportService, GoogleChartsService,
            CategoryService, PublisherAgencyService, CountryService ],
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
          countryService: CountryService ) => {
            underTest = new BaseReportComponent( localizationService, fileService, merchantAccountService,
                publisherAccountService, campaignService, siteService, reportService, googleChartsService,
                categoryService, checkboxService, publisherAgencyService, countryService );
        } ) );

    it( "Method getCountriesAndSetDefaultSelectedCountryCode SHOULD set correct values for some variables WHEN error does not occurs and country selector is enabled", () => {
        // given
        underTest.isCountrySelectionEnabled = true;
        const countryCode: string = "countryCode";
        spyOn( mockCountryService, "getCountries" ).and.returnValue( of( countries ) );
        spyOn( mockCountryService, "getStaffCountryCode" ).and.returnValue( of( countryCode ) );

        // when
        underTest.getCountriesAndSetDefaultSelectedCountryCode();

        // then
        expect( underTest.selectedCountryCode ).toBe( "countryCode" );
        expect( underTest.countries ).toEqual( countries );
    } );

    it( "Method getCountriesAndSetDefaultSelectedCountryCode SHOULD set correct values for some variables WHEN error does not occurs and country selector is not enabled", () => {
        // given
        underTest.isCountrySelectionEnabled = false;
        const countryCode: string = "";
        spyOn( mockCountryService, "getCountries" ).and.returnValue( of( countries ) );
        spyOn( mockCountryService, "getStaffCountryCode" ).and.returnValue( of( countryCode ) );

        // when
        underTest.getCountriesAndSetDefaultSelectedCountryCode();

        // then
        expect( underTest.selectedCountryCode ).toBe( "" );
        expect( underTest.countries ).toEqual( countries );
    } );

    it( "Method getCountriesAndSetDefaultSelectedCountryCode SHOULD set correct values for some variables WHEN error occurs", () => {
        // given
        spyOn( mockCountryService, "getCountries" ).and.returnValue( countries );
        spyOn( mockCountryService, "getStaffCountryCode" ).and.returnValue( throwError( new Error() ) );

        // when
        underTest.getCountriesAndSetDefaultSelectedCountryCode();

        // then
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.countries ).toEqual( [] );
        expect( underTest.selectedCountryCode ).toBe( "" );
    } );
    
    it( "Method findZoneId SHOULD return correct zoneId WHEN selected country code exists", () => {
        // given
        const zoneId: string = "Asia/Jakarta";
        underTest.countries = countries;
        underTest.selectedCountryCode = "ID";

        // when
        const expected = underTest.findZoneId();

        // then
        expect( zoneId ).toEqual( expected );
    });

    it( 'Method loadCampaigns SHOULD set campaigns WHEN API call is successful', () => {
        // given
        const campaigns: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        const inputCondition: string = 'inputCondition';
        const countryCode: string = 'ID';
        underTest.selectedCountryCode = countryCode;
        spyOn( mockCampaignService, 'getCampaigns' ).and.returnValue( of( campaigns ) );

        // when
        underTest.loadCampaigns( inputCondition );

        // then
        expect( mockCampaignService.getCampaigns ).toHaveBeenCalledWith( inputCondition, countryCode );
        expect( underTest.campaignNames ).toBe( campaigns );
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method loadCampaigns SHOULD not set campaigns WHEN error occurred and error instance is error', () => {
        // given
        const error: Error = new Error();
        const inputCondition: string = 'inputCondition';
        const countryCode: string = 'ID';
        underTest.selectedCountryCode = countryCode;
        spyOn( mockCampaignService, 'getCampaigns' ).and.returnValue( throwError( error ) );

        // when
        underTest.loadCampaigns( inputCondition );

        // then
        expect( mockCampaignService.getCampaigns ).toHaveBeenCalledWith( inputCondition, countryCode );
        expect( underTest.campaignNames ).toEqual( [] );
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
    } );
} );