import { inject, TestBed, fakeAsync, tick, flush } from '@angular/core/testing';
import { BehaviorSubject, Observable, of, Subject, throwError } from 'rxjs';
import {
    BaseReportComponent,
    CampaignReportConditions,
    CampaignService,
    CategoryService,
    Checkbox,
    CheckboxService,
    ConversionReportConditions,
    conversionStatus,
    CountryService,
    EmailService,
    FileService,
    GoogleChartsService,
    ItemGroup,
    LocalizationService,
    MerchantAccountService,
    MerchantPaymentApprovedEnableConfiguration,
    PendingForMerchantPaymentConfiguration,
    PermissionService,
    PopupConfiguration,
    PublisherAccountService,
    PublisherAgencyService,
    ReportConditions,
    ReportService,
    SiteService
} from '../../../app';

class MockLocalizationService {
}

class MockFileService {
}

class MockCheckboxService {
    initCheckboxes( array: string[] ): Checkbox[] {
        return null;
    }
}

class MockMerchantAccountService {
    getMerchantAccounts( conditions: string ): Observable<any> {
        return of( null );
    }
}

class MockPublisherAccountService {
    getPublisherAccounts( conditions: string ): Observable<any> {
        return of( null );
    }
}

class MockPermissionService {
    isAllCountryDataAccessPermitted(): Observable<any> {
        return of( null );
    }
}

class MockCampaignService {
    getCampaigns( keyword: string, countryCode: string ): Observable<any> {
        return null;
    }
}

class MockSiteService {
    getSites( conditions: any ): Observable<any> {
        return of( null );
    }
}

class MockReportService {
    requestConversionReportForAsyncExport( conditions: ConversionReportConditions, type: string,
                                           staffId: string, zoneId: string ): Observable<any> {
        return null;
    }

    requestCampaignReportForAsyncExport( conditions: CampaignReportConditions, zoneId: string ):
        Observable<any> {
        return null;
    }
}

class MockGoogleChartsService {
    getTableOptions(
        data: any,
        options: any
    ) {
    }
}

class MockCategoryService {
}

class MockPublisherAgencyService {
}

class MockEmailService {
    findStaffEmail():
        Observable<string> {
        return null;
    }
}

class M {

}

class C extends ReportConditions {

}

class MockCountryService {
    getActiveCountries(): Observable<any> {
        return null;
    }

    getStaffCountryCode(): Observable<any> {
        return null;
    }

    getGlobalCountryCode(): Observable<any> {
        return null;
    }

    getPendingForMerchantPayment(): Observable<PendingForMerchantPaymentConfiguration[]> {
        return null;
    }

    getMerchantPaymentApprovedEnableConfiguration(): Observable<MerchantPaymentApprovedEnableConfiguration[]> {
        return null;
    }
}

const countries = [
    { code: 'ID', name: 'Indonesia', zoneId: 'Asia/Jakarta' },
    { code: 'MY', name: 'Malaysia', zoneId: 'Asia/Kuala_Lumpur' }];

const globalCountryCode = 'SG';

describe( 'CampaignReportComponent Test', () => {
    let underTest: BaseReportComponent<M, C>;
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
    const mockEmailService = new MockEmailService();
    const mockPermissionService = new MockPermissionService();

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
                { provide: EmailService, useValue: mockEmailService },
                { provide: PermissionService, useValue: mockPermissionService },
            ]
        } );
    } );

    beforeEach( inject( [LocalizationService,
            FileService, CheckboxService,
            MerchantAccountService, PublisherAccountService,
            CampaignService, SiteService, ReportService, GoogleChartsService,
            CategoryService, PublisherAgencyService, CountryService, EmailService, PermissionService],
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
          countryService: CountryService,
          emailService: EmailService,
          permissionService: PermissionService ) => {
            underTest = new BaseReportComponent( localizationService, fileService, merchantAccountService,
                publisherAccountService, campaignService, siteService, reportService, googleChartsService,
                categoryService, checkboxService, publisherAgencyService, countryService, emailService, permissionService );
        } ) );

    it( 'Method getActiveCountriesAndSetDefaultSelectedCountryCode SHOULD set correct values for some variables WHEN error does not occurs and country selector is enabled', () => {
        // given
        underTest.isCountrySelectionEnabled = true;
        const countryCode = 'countryCode';
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( of( countries ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( of( countryCode ) );

        // when
        underTest.getActiveCountriesAndSetDefaultSelectedCountryCode();

        // then
        expect( underTest.selectedCountryCode ).toBe( 'countryCode' );
        expect( underTest.countries ).toEqual( countries );
    } );

    it( 'Method getActiveCountriesAndSetDefaultSelectedCountryCode SHOULD set correct values for some variables WHEN error does not occurs and country selector is not enabled', () => {
        // given
        underTest.isCountrySelectionEnabled = false;
        const countryCode = '';
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( of( countries ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( of( countryCode ) );

        // when
        underTest.getActiveCountriesAndSetDefaultSelectedCountryCode();

        // then
        expect( underTest.selectedCountryCode ).toBe( '' );
        expect( underTest.countries ).toEqual( countries );
    } );

    it( 'Method getActiveCountriesAndSetDefaultSelectedCountryCode SHOULD set correct values for some variables WHEN error occurs', () => {
        // given
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( of( countries ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( throwError( new Error() ) );

        // when
        underTest.getActiveCountriesAndSetDefaultSelectedCountryCode();

        // then
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.countries ).toEqual( [] );
        expect( underTest.selectedCountryCode ).toBe( '' );
    } );

    it( 'Method findZoneId SHOULD return correct zoneId WHEN selected country code exists', () => {
        // given
        const zoneId = 'Asia/Jakarta';
        underTest.countries = countries;
        underTest.selectedCountryCode = 'ID';

        // when
        const expected = underTest.findZoneId();

        // then
        expect( zoneId ).toEqual( expected );
    } );

    it( 'Method loadCampaigns SHOULD set campaigns WHEN API call is successful', () => {
        // given
        const campaigns: ItemGroup[] = [new ItemGroup( 'test', 1 )];
        const inputCondition = 'inputCondition';
        const countryCode = 'ID';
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
        const inputCondition = 'inputCondition';
        const countryCode = 'ID';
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

    it( 'Method confirmDownloadProcess SHOULD set correct conversion data and correct popup configuration WHEN condition is Conversion and no error occurred', () => {
        // given
        const conditions = createConversionReportConditions();
        const isConfirmed = true;
        const zoneId = 'Asia/Jakarta';
        const type = 'CONVERSION';
        const staffId = 'staffId';
        const result = 'OK';
        spyOn( mockReportService, 'requestConversionReportForAsyncExport' ).and.returnValue( of( result ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'setDownloadProcessInformationPopConfiguration' ).and.stub();

        // when
        underTest.confirmDownloadProcess( isConfirmed );

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowDownloadConfirmationPopup ).toBe( false );
        expect( underTest.setDownloadProcessInformationPopConfiguration ).toHaveBeenCalled();
        expect( mockReportService.requestConversionReportForAsyncExport ).toHaveBeenCalledWith( conditions, zoneId );
    } );

    it( 'Method confirmDownloadProcess SHOULD should show download fail configuration popup WHEN condition is ConversionReportConditions and error occurred', () => {
        // given
        const conditions = createConversionReportConditions();
        const isConfirmed = true;
        const zoneId = 'Asia/Jakarta';
        const type = 'CONVERSION';
        const staffId = 'staffId';
        const error = new Error();
        spyOn( mockReportService, 'requestConversionReportForAsyncExport' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'setDownloadFailPopupConfiguration' ).and.stub();

        // when
        underTest.confirmDownloadProcess( isConfirmed );

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.setDownloadFailPopupConfiguration ).toHaveBeenCalled();
        expect( underTest.isShowDownloadConfirmationPopup ).toBe( false );
        expect( mockReportService.requestConversionReportForAsyncExport ).toHaveBeenCalledWith( conditions,  zoneId );
    } );

    it( 'Method confirmDownloadProcess SHOULD should close download confirmation popup WHEN called for cancellation', () => {
        // given
        const isConfirmed = false;

        // when
        underTest.confirmDownloadProcess( isConfirmed );

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowDownloadConfirmationPopup ).toBe( false );
    } );

    it( 'Method confirmDownloadProcess SHOULD set correct campaign data and correct popup configuration WHEN condition is CampaignReportConditions and no error occurred', () => {
        // given
        const conditions = createCampaignReportConditions();
        const isConfirmed = true;
        const zoneId = 'Asia/Jakarta';
        const result = 'OK';
        spyOn( mockReportService, 'requestCampaignReportForAsyncExport' ).and.returnValue( of( result ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'setDownloadProcessInformationPopConfiguration' ).and.stub();

        // when
        underTest.confirmDownloadProcess( isConfirmed );

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowDownloadConfirmationPopup ).toBe( false );
        expect( underTest.setDownloadProcessInformationPopConfiguration ).toHaveBeenCalled();
        expect( mockReportService.requestCampaignReportForAsyncExport ).toHaveBeenCalledWith( conditions, zoneId );
    } );

    it( 'Method confirmDownloadProcess SHOULD show download fail configuration popup WHEN condition is CampaignReportCondition and error occurred', () => {
        // given
        const conditions = createCampaignReportConditions();
        const isConfirmed = true;
        const zoneId = 'Asia/Jakarta';
        const error = new Error();
        spyOn( mockReportService, 'requestCampaignReportForAsyncExport' ).and.returnValue( throwError( error ) );
        spyOn( underTest, 'findZoneId' ).and.returnValue( zoneId );
        spyOn( underTest, 'setDownloadFailPopupConfiguration' ).and.stub();

        // when
        underTest.confirmDownloadProcess( isConfirmed );

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.setDownloadFailPopupConfiguration ).toHaveBeenCalled();
        expect( underTest.isShowDownloadConfirmationPopup ).toBe( false );
        expect( underTest.findZoneId ).toHaveBeenCalled();
        expect( mockReportService.requestCampaignReportForAsyncExport ).toHaveBeenCalledWith( conditions, zoneId );
    } );

    it( 'Method showDownloadConfirmationPopup SHOULD set correct download confirmation popup WHEN valid email exists', () => {
        // given
        const email = 'email';
        spyOn( mockEmailService, 'findStaffEmail' ).and.returnValue( of( email ) );
        spyOn( underTest, 'setDownloadConfirmationPopupConfiguration' ).and.stub();

        // when
        underTest.showDownloadConfirmationPopup( underTest.conditions );

        // then
        expect( underTest.isShowDownloadConfirmationPopup ).toBe( true );
        expect( underTest.setDownloadConfirmationPopupConfiguration ).toHaveBeenCalled();
    } );

    it( 'Method showDownloadConfirmationPopup SHOULD set call email update confirmation popup WHEN no valid email exists', () => {
        // given
        spyOn( mockEmailService, 'findStaffEmail' ).and.returnValue( of( null ) );
        spyOn( underTest, 'setEmailUpdatePopupConfiguration' ).and.stub();

        // when
        underTest.showDownloadConfirmationPopup( underTest.conditions );

        // then
        expect( underTest.email ).toBeUndefined();
        expect( mockEmailService.findStaffEmail ).toHaveBeenCalled();
        expect( underTest.setEmailUpdatePopupConfiguration ).toHaveBeenCalled();
    } );

    it( 'Method setDownloadConfirmationPopupConfiguration SHOULD set correct popupConfiguration WHEN called', () => {
        // given
        underTest.downloadConfirmationPopupConfiguration = new PopupConfiguration();
        underTest.email = 'email';
        const popupTitle = 'Download';
        const popupMessage = 'A download link will be sent to your email address ' + underTest.email + ' when the report is ready.';
        underTest.isShowDownloadConfirmationPopup = true;

        // when
        underTest.setDownloadConfirmationPopupConfiguration();

        // then
        expect( underTest.downloadConfirmationPopupConfiguration ).not.toBeNull();
        expect( underTest.downloadConfirmationPopupConfiguration.title ).toEqual( popupTitle );
        expect( underTest.downloadConfirmationPopupConfiguration.actionConfirmationButtonName ).toEqual( 'OK' );
        expect( underTest.downloadConfirmationPopupConfiguration.actionCancellationButtonName ).toEqual( 'Cancel' );
        expect( underTest.downloadConfirmationPopupConfiguration.message ).toEqual( popupMessage );
    } );

    it( 'Method setDownloadFailPopConfiguration SHOULD set correct popupConfiguration WHEN called ', () => {
        // given
        underTest.downloadFailPopupConfiguration = new PopupConfiguration();
        const error = { status: 400, error: { errorMessage: 'error' } };
        const popupTitle = 'Sorry! Your request failed.';
        const popupMessage = '<span class=\'wrapped-err-msg\'>Error code: ' + error.status + '<br><br>'
            + 'Error message: ' + error.error.errorMessage + '</span>';
        underTest.isShowDownloadFailPopup = true;

        // when
        underTest.setDownloadFailPopupConfiguration( error );

        // then
        expect( underTest.downloadFailPopupConfiguration ).not.toBeNull();
        expect( underTest.downloadFailPopupConfiguration.title ).toEqual( popupTitle );
        expect( underTest.downloadFailPopupConfiguration.actionConfirmationButtonName ).toEqual( 'OK' );
        expect( underTest.downloadFailPopupConfiguration.messageWithInnerHtml ).toEqual( popupMessage );
    } );

    it( 'Method setEmailUpdatePopupConfiguration SHOULD set correct popupConfiguration WHEN called ', () => {
        // given
        underTest.emailUpdatePopupConfiguration = new PopupConfiguration();
        const popupTitle = 'Download';
        const popupMessage = 'An available email address is required to download the report. Please <a href=http://localhost:8080/istools/s/account-setting target=\'_blank\'>update your email address</a>'
            + ' and try again.';

        // when
        underTest.setEmailUpdatePopupConfiguration();

        // then
        expect( underTest.emailUpdatePopupConfiguration ).not.toBeNull();
        expect( underTest.emailUpdatePopupConfiguration.title ).toEqual( popupTitle );
        expect( underTest.emailUpdatePopupConfiguration.actionConfirmationButtonName ).toEqual( 'OK' );
        expect( underTest.emailUpdatePopupConfiguration.messageWithInnerHtml ).toEqual( popupMessage );
    } );

    it( 'Method setDownloadProcessInformationPopConfiguration SHOULD set correct popupConfiguration WHEN called ', () => {
        // given
        underTest.downloadInformationPopupConfiguration = new PopupConfiguration();
        const popupTitle = 'Your request has been accepted!';
        const popupMessage = 'It may take several minutes for the system to prepare the report. Please kindly wait for the email. Thank you.';

        // when
        underTest.setDownloadProcessInformationPopConfiguration();

        // then
        expect( underTest.downloadInformationPopupConfiguration ).not.toBeNull();
        expect( underTest.downloadInformationPopupConfiguration.title ).toEqual( popupTitle );
        expect( underTest.downloadInformationPopupConfiguration.actionConfirmationButtonName ).toEqual( 'OK' );
        expect( underTest.downloadInformationPopupConfiguration.message ).toEqual( popupMessage );
    } );

    it( 'Method confirmDownloadInformationPopup SHOULD should close download information popup WHEN called ', () => {
        // when
        underTest.confirmDownloadInformationPopup();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowDownloadInformationPopup ).toBe( false );
    } );

    it( 'Method confirmEmailUpdatePopup SHOULD should close email update popup WHEN called ', () => {
        // when
        underTest.confirmEmailUpdatePopup();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isShowEmailUpdatePopup ).toBe( false );
        expect( underTest.isShowDownloadInformationPopup ).toBe( false );
    } );

    it( 'Method confirmDownloadFailPopup SHOULD should close download fail popup WHEN called ', () => {
        // when
        underTest.confirmDownloadFailPopup();

        // then
        expect( underTest.isShowDownloadFailPopup ).toBe( false );
    } );

    it( 'Method setPublisherTypeSelectionValue SHOULD call correct methods WHEN called', () => {
        // given
        const isCountryDataAccessPermitted = true;
        const countryCode = 'SG';
        spyOn( mockPermissionService, 'isAllCountryDataAccessPermitted' ).and.returnValue( of( isCountryDataAccessPermitted ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( of( countryCode ) );
        spyOn( underTest, 'checkPublisherType' ).and.stub();

        // when
        underTest.setPublisherTypeSelectionValue();

        // then
        expect( mockPermissionService.isAllCountryDataAccessPermitted ).toHaveBeenCalled();
        expect( mockCountryService.getStaffCountryCode ).toHaveBeenCalled();
        expect( underTest.checkPublisherType ).toHaveBeenCalled();
    } );

    it( 'Method checkPublisherType SHOULD set true to isPublisherTypeSelectionEnabled WHEN staff country code is global country code', () => {
        // given
        underTest.staffCountryCode = globalCountryCode;
        underTest.globalCountryCode = globalCountryCode;

        // when
        underTest.checkPublisherType();

        // then
        expect( underTest.isPublisherTypeSelectionEnabled ).toBeTruthy();
    } );

    it( 'Method checkPublisherType SHOULD set true to isPublisherTypeSelectionEnabled WHEN staff country code is not global country code and isAllCountryDataAccessPermitted is true and selected country code is global country code', () => {
        // given
        underTest.staffCountryCode = 'ID';
        underTest.globalCountryCode = globalCountryCode;
        underTest.isAllCountryDataAccessPermitted = true;
        underTest.selectedCountryCode = globalCountryCode;

        // when
        underTest.checkPublisherType();

        // then
        expect( underTest.isPublisherTypeSelectionEnabled ).toBeTruthy();
    } );

    it( 'Method checkPublisherType SHOULD set false to isPublisherTypeSelectionEnabled WHEN staff country code is not global country code and isAllCountryDataAccessPermitted is false and selected country code is global country code', () => {
        // given
        underTest.staffCountryCode = 'ID';
        underTest.globalCountryCode = globalCountryCode;
        underTest.isAllCountryDataAccessPermitted = false;
        underTest.selectedCountryCode = globalCountryCode;

        // when
        underTest.checkPublisherType();

        // then
        expect( underTest.isPublisherTypeSelectionEnabled ).toBeFalsy();
    } );

    it( 'Method checkPublisherType SHOULD set false to isPublisherTypeSelectionEnabled WHEN staff country code is not global country code and isAllCountryDataAccessPermitted is true and selected country code is not global country code', () => {
        // given
        underTest.staffCountryCode = 'ID';
        underTest.globalCountryCode = globalCountryCode;
        underTest.isAllCountryDataAccessPermitted = true;
        underTest.selectedCountryCode = 'MY';

        // when
        underTest.checkPublisherType();

        // then
        expect( underTest.isPublisherTypeSelectionEnabled ).toBeFalsy();
    } );

    it( 'Method enablePublisherType SHOULD call correct methods when isCountrySelectionEnabled is true', () => {
        // given
        underTest.isCountrySelectionEnabled = true;
        underTest.isPublisherTypeSelectionEnabled = true;
        spyOn( underTest, 'getGlobalCountryCode' ).and.stub();
        spyOn( underTest, 'setPublisherTypeSelectionValue' ).and.stub();

        // when
        underTest.enablePublisherType();

        // then
        expect( underTest.isPublisherTypeSelectionEnabled ).toBeTruthy();
        expect( underTest.getGlobalCountryCode ).toHaveBeenCalled();
        expect( underTest.setPublisherTypeSelectionValue ).toHaveBeenCalled();
    } );

    it( 'Method enablePublisherType SHOULD set false to isPublisherTypeSelectionEnabled and not call methods when isCountrySelectionEnabled is false', () => {
        // given
        underTest.isCountrySelectionEnabled = false;
        underTest.isPublisherTypeSelectionEnabled = true;
        spyOn( underTest, 'getGlobalCountryCode' ).and.stub();
        spyOn( underTest, 'setPublisherTypeSelectionValue' ).and.stub();

        // when
        underTest.enablePublisherType();

        // then
        expect( underTest.isPublisherTypeSelectionEnabled ).toBeFalsy();
        expect( underTest.getGlobalCountryCode ).not.toHaveBeenCalled();
        expect( underTest.setPublisherTypeSelectionValue ).not.toHaveBeenCalled();
    } );

    it( 'Method setPublisherType SHOULD call checkPublisherType WHEN called', () => {
        // given
        underTest.conditions = new ConversionReportConditions( '', '' );
        underTest.conditions.selectedPublisherType = 'GLOBAL';
        spyOn( underTest, 'checkPublisherType' ).and.stub();

        // when
        underTest.setPublisherType();

        // then
        expect( underTest.checkPublisherType ).toHaveBeenCalled();
    } );

    it( 'Method getGlobalCountryCode SHOULD set correct global country code WHEN called', () => {
        // given
        const countryCode = 'SG';
        spyOn( mockCountryService, 'getGlobalCountryCode' ).and.returnValue( of( countryCode ) );

        // when
        underTest.getGlobalCountryCode();

        // then
        expect( underTest.globalCountryCode ).toBe( countryCode );
        expect( mockCountryService.getGlobalCountryCode ).toHaveBeenCalled();
    } );

    it( 'Method initConversionStatuses SHOULD return correct data WHEN called', () => {
        // Given
        const pendingForMerchantConfigurations = [new PendingForMerchantPaymentConfiguration( 'ID', false ),
            new PendingForMerchantPaymentConfiguration( 'MY', true ),
            new PendingForMerchantPaymentConfiguration( 'SG', true )
        ];
        const merchantPaymentApprovedEnableConfiguration = [new MerchantPaymentApprovedEnableConfiguration( 'ID', false ),
            new MerchantPaymentApprovedEnableConfiguration( 'MY', true ),
            new MerchantPaymentApprovedEnableConfiguration( 'SG', true )
        ];
        spyOn( mockCountryService, 'getPendingForMerchantPayment' ).and.returnValue( of( pendingForMerchantConfigurations ) );
        spyOn( mockCountryService, 'getMerchantPaymentApprovedEnableConfiguration' ).and.returnValue( of( merchantPaymentApprovedEnableConfiguration ) );
        spyOn( underTest, 'setConversionStatuses' ).and.stub();

        // when
        underTest.initConversionStatuses();

        // then
        expect( underTest.countriesHasPendingForMerchantPayment ).toBe( pendingForMerchantConfigurations );
        expect( underTest.setConversionStatuses ).toHaveBeenCalled();
    } );

    it( 'Method setConversionStatuses SHOULD return correct data WHEN the country has pending for merchant payment', () => {
        // Given
        underTest.countriesHasPendingForMerchantPayment = [new PendingForMerchantPaymentConfiguration( 'ID', false ),
            new PendingForMerchantPaymentConfiguration( 'MY', true ),
            new PendingForMerchantPaymentConfiguration( 'SG', true )
        ];
        underTest.merchantPaymentApprovedEnableConfiguration = [];
        underTest.selectedCountryCode = 'SG';
        const expected = createConversionStatusesContainPendingForMerchantPayment();
        spyOn( mockCheckboxService, 'initCheckboxes' ).and.returnValue( expected );

        // when
        underTest.setConversionStatuses();

        // then
        expect( underTest.conversionStatuses ).toEqual( expected );
    } );

    it( 'Method setConversionStatuses SHOULD return correct data WHEN the country does not have pending for merchant payment', () => {
        // Given
        underTest.countriesHasPendingForMerchantPayment = [new PendingForMerchantPaymentConfiguration( 'ID', false ),
            new PendingForMerchantPaymentConfiguration( 'MY', false ),
            new PendingForMerchantPaymentConfiguration( 'SG', false )
        ];
        underTest.merchantPaymentApprovedEnableConfiguration = [];
        underTest.selectedCountryCode = 'SG';
        const expected = createConversionStatusesDoNotContainPendingForMerchantPayment();
        spyOn( mockCheckboxService, 'initCheckboxes' ).and.returnValue( expected );

        // when
        underTest.setConversionStatuses();

        // then
        expect( underTest.conversionStatuses ).toEqual( expected );
    } );

    it( 'Method changeConversionStatusAndPublisherType SHOULD return correct data WHEN called', () => {
        // Given
        spyOn( underTest, 'setPublisherType' ).and.stub;
        spyOn( underTest, 'setConversionStatuses' ).and.stub;
        spyOn( underTest, 'resetSearchedList' ).and.stub;

        // when
        underTest.changeConversionStatusAndPublisherType();

        // then
        expect( underTest.setPublisherType ).toHaveBeenCalled();
        expect( underTest.setConversionStatuses ).toHaveBeenCalled();
        expect( underTest.resetSearchedList ).toHaveBeenCalled();
    } );

    it( 'Method handlePublisherNameSearch SHOULD return correct data WHEN called', fakeAsync(() => {
        // given
        const keyword = 'validKeyword';
        spyOn(underTest, 'loadPublishers').and.stub();
        underTest.handlePublisherNameSearch(); // Set up subscription first

        // when
        underTest.publisherKeyword$.next(keyword); // Then emit value

        // then
        tick(underTest.dueTime + 300);
        expect(underTest.publisherNameLoading).toBeTruthy();
        flush();
    }) );

    it( 'Method handlePublisherSiteSearch SHOULD return correct data WHEN called', fakeAsync(() => {
        // given
        const mockSiteKeyword = 'mockKeyword';
        spyOn(underTest, 'loadSites').and.stub();
        underTest.handlePublisherSiteSearch(); // Set up subscription first

        // when
        underTest.siteKeyword$.next(mockSiteKeyword); // Then emit value

        // then
        tick(underTest.dueTime + 300);
        expect(underTest.siteLoading).toBeTruthy();
        flush();
    }) );

    it( 'Method handleMerchantSearch SHOULD return correct data WHEN called', fakeAsync(() => {
        // given
        const mockMerchantKeyword = 'mockKeyword';
        spyOn( underTest, 'loadMerchants' ).and.stub();
        underTest.handleMerchantSearch(); // Set up subscription first

        // when
        underTest.merchantKeyword$.next( mockMerchantKeyword ); // Then emit value

        // then
        tick(underTest.dueTime + 300);
        expect(underTest.merchantNameLoading).toBeTruthy();
        flush();
    }) );

    it( 'Method handleCampaignSearch SHOULD return correct data WHEN called', fakeAsync(() => {
        // given
        const keyword = 'validKeyword';
        spyOn(underTest, 'loadCampaigns').and.stub();
        underTest.handleCampaignSearch(); // Set up subscription first

        // when
        underTest.campaignKeyword$.next(keyword); // Then emit value

        // then
        tick(underTest.dueTime + 300);
        expect(underTest.campaignLoading).toBeTruthy();
        flush();
    }) );

    it( 'Method resetSearchedList SHOULD return correct data WHEN called', () => {
        // Given
        underTest.publisherNames = [new ItemGroup( 'test', 1 )];
        underTest.siteNames = [new ItemGroup( 'test', 1 )];
        underTest.merchantNames = [new ItemGroup( 'test', 1 )];
        underTest.campaignNames = [new ItemGroup( 'test', 1 )];

        // when
        underTest.resetSearchedList();

        // then
        expect( underTest.publisherNames ).toEqual( [] );
        expect( underTest.siteNames ).toEqual( [] );
        expect( underTest.merchantNames ).toEqual( [] );
        expect( underTest.campaignNames ).toEqual( [] );
    } );

    it( 'Method drawTable SHOULD initialize table options correctly for the current page', () => {
        // given
        const currentPage = 2;
        const mockReportItemsPage1 = [{ id: 1, name: 'Item 1' }];
        const mockReportItemsPage2 = [{ id: 2, name: 'Item 2' }];
        const mockReportItems = [mockReportItemsPage1, mockReportItemsPage2];
        const mockTableColumnNames = ['ID', 'Name'];
        const mockTableOptions = {
            dataTable: {},
            options: { frozenColumns: 0, sort: 'enable' },
        };
        underTest.reportItemGroups = mockReportItems;
        underTest.tableColumnNames = mockTableColumnNames;
        spyOn( underTest, 'splitArrayIntoPages' ).and.callFake( () => null );
        spyOn( mockGoogleChartsService, 'getTableOptions' ).and.returnValue(mockTableOptions);

        // when
        underTest.drawTable( currentPage );

        // then
        expect( underTest.splitArrayIntoPages ).toHaveBeenCalled();
        expect( mockGoogleChartsService.getTableOptions ).toHaveBeenCalledWith(
            mockReportItems[currentPage - 1],
            mockTableColumnNames
        );
        expect( underTest.tableOptions.options.frozenColumns ).toBe( underTest.tableOption );
        expect( underTest.tableOptions.options.sort ).toBe( 'disable' );
    } );

    it( 'Method splitArrayIntoPages SHOULD split reportItems correctly into pages', () => {
        // given
        const mockReportItems = [
            { id: 1, name: 'Item 1' },
            { id: 2, name: 'Item 2' },
            { id: 3, name: 'Item 3' },
            { id: 4, name: 'Item 4' },
        ];
        const mockCurrentPageSize = 2;
        underTest.reportItems = mockReportItems;
        underTest.currentPageSize = mockCurrentPageSize;

        // when
        underTest.splitArrayIntoPages();

        // then
        expect( underTest.reportItemGroups ).toEqual( [
            [{ id: 1, name: 'Item 1' }, { id: 2, name: 'Item 2' }],
            [{ id: 3, name: 'Item 3' }, { id: 4, name: 'Item 4' }],
        ] );
        expect( underTest.currentPageItems ).toEqual( [{ id: 1, name: 'Item 1' }, {
            id: 2,
            name: 'Item 2'
        }] );
        expect( underTest.totalPages ).toBe( 2 );
    } );

    function createConversionReportConditions(): ConversionReportConditions {
        const conditions = new ConversionReportConditions( '2018-01-01', '2018-01-01' );
        underTest.conditions = conditions;
        return conditions;
    }

    function createCampaignReportConditions(): CampaignReportConditions {
        const conditions = new CampaignReportConditions( '2018-01-01', '2018-01-01' );
        underTest.conditions = conditions;
        return conditions;
    }

    function createConversionStatusesContainPendingForMerchantPayment(): Checkbox[] {
        return [new Checkbox( conversionStatus.approved, false ), new Checkbox( conversionStatus.pending, false ),
            new Checkbox( conversionStatus.rejected, false ), new Checkbox( conversionStatus.pendingForMerchantPayment, false )];
    }

    function createConversionStatusesDoNotContainPendingForMerchantPayment(): Checkbox[] {
        return [new Checkbox( conversionStatus.approved, false ), new Checkbox( conversionStatus.pending, false ),
            new Checkbox( conversionStatus.rejected, false )];
    }
} );
