import { TestBed, inject } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { env } from '../../../../environments/environment';
import {
    CampaignService,
    CountryService,
    RegisterConversionWithClickIdConditions,
    conversionPopupActionsButtonClass,
    conversionPopupActionsButtonName,
    conversionPopupTitleOptions,
    conversionUpdateMessages,
    defaultPopupActionsButtonName,
    LocalizationService,
    ConversionService,
    MonthlyClosureService,
    MomentService,
    PermissionService,
    StaffAccountService, DateRangePickerService, conversionUpdateFailParamNames
} from '../../../../app';
import { RegisterWithClickIdComponent } from 'src/app/istools/conversion/register-with-click-id/register-with-click-id.component';

class MockCampaignService {
}

class MockConversionService {
    registerConversionsWithClickId( conditions: RegisterConversionWithClickIdConditions ): Observable<boolean> {
        return null;
    }
}

class MockCountryService {
}

class MockLocalizationService {
    localizeWithParameters( localizationString: string, parameters = {}): Observable<string> {
        return of( '' );
    }
    localize( localizationString: string ): Observable<string> {
        return of( '' );
    }
}

class MockMomentService {
    getDateToday(): string {
        return '';
    }
}

class MockMonthlyClosureService {
}

class MockPermissionService {
}

class MockStaffAccountService {
    getEmail(): Observable<string> {
        return null;
    }
}

class MockDateRangePickerService {
}

describe( 'RegisterWithClickIdComponent Test', () => {
    let underTest: RegisterWithClickIdComponent;
    const mockCampaignService = new MockCampaignService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockMonthlyClosureService = new MockMonthlyClosureService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockPermissionService = new MockPermissionService();
    const mockConversionService = new MockConversionService();
    const mockLocalizationService = new MockLocalizationService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const localizedString = 'localizedString';
    const countryCode = 'MY';
    const createMockFile = ( fileName: string = 'fileName' ): File => {
        const blob = new Blob( [''], { type: 'text/html' });
        blob['lastModifiedDate'] = '';
        blob['name'] = fileName;
        return blob as File;
    };

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: MonthlyClosureService, useValue: mockMonthlyClosureService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: StaffAccountService, useValue: mockStaffAccountService },
                { provide: ConversionService, useValue: mockConversionService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService},
            ]
        });
    });

    beforeEach( inject( [CampaignService, CountryService, MomentService, MonthlyClosureService,
        PermissionService, StaffAccountService, ConversionService, LocalizationService],
        ( campaignService: CampaignService,
          countryService: CountryService,
          momentService: MomentService,
          monthlyClosureService: MonthlyClosureService,
          permissionService: PermissionService,
          staffAccountService: StaffAccountService,
          conversionService: ConversionService,
          localizationService: LocalizationService,
          dateRangePickerService: DateRangePickerService
          ) => {
            underTest = new RegisterWithClickIdComponent( campaignService, countryService, momentService,
                monthlyClosureService, permissionService, staffAccountService, conversionService, localizationService, dateRangePickerService );
        }) );

    it( 'Method ngOnInit SHOULD call methods correctly WHEN isCountrySelectionEnabled is true', () => {
        // given
        underTest.isCountrySelectionEnabled = true;
        spyOn( underTest, 'init' ).and.stub();
        spyOn( underTest, 'setTodayAsDefault' ).and.stub();
        spyOn( underTest, 'setLastDayOfClosedMonth' ).and.stub();
        spyOn( underTest, 'loadCampaigns' ).and.stub();
        spyOn( underTest, 'hasMassActionApproveCsvShowPermission' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.init ).toHaveBeenCalled();
        expect( underTest.setTodayAsDefault ).toHaveBeenCalled();
        expect( underTest.hasMassActionApproveCsvShowPermission ).toHaveBeenCalled();
        expect( underTest.setLastDayOfClosedMonth ).not.toHaveBeenCalled();
        expect( underTest.loadCampaigns ).not.toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD call methods correctly WHEN isCountrySelectionEnabled is false', () => {
        // given
        env.countryCode = 'ID';
        underTest.isCountrySelectionEnabled = false;
        spyOn( underTest, 'init' ).and.stub();
        spyOn( underTest, 'setTodayAsDefault' ).and.stub();
        spyOn( underTest, 'setLastDayOfClosedMonth' ).and.stub();
        spyOn( underTest, 'loadCampaigns' ).and.stub();
        spyOn( underTest, 'hasMassActionApproveCsvShowPermission' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.init ).not.toHaveBeenCalled();
        expect( underTest.selectedCountryCode ).toBe( 'ID' );
        expect( underTest.setLastDayOfClosedMonth ).toHaveBeenCalled();
        expect( underTest.loadCampaigns ).toHaveBeenCalled();
        expect( underTest.setTodayAsDefault ).toHaveBeenCalled();
        expect( underTest.hasMassActionApproveCsvShowPermission ).toHaveBeenCalled();
    });

    it( 'Method confirmRegisterProcess SHOULD call setRegisterSuccessPopupConfiguration method WHEN variation is true and success register', () => {
        // given
        spyOn( mockConversionService, 'registerConversionsWithClickId' ).and.returnValue( of(true) );
        spyOn( underTest, 'setRegisterSuccessPopupConfiguration' ).and.stub();
        spyOn( underTest, 'setRegisterFailPopupConfiguration' ).and.stub();

        // when
        underTest.confirmRegisterProcess( true );

        // then
        expect( mockConversionService.registerConversionsWithClickId ).toHaveBeenCalledWith( underTest.conditions );
        expect( underTest.setRegisterSuccessPopupConfiguration ).toHaveBeenCalled();
        expect( underTest.setRegisterFailPopupConfiguration ).not.toHaveBeenCalled();
    });

    it( 'Method confirmRegisterProcess SHOULD call setRegisterFailPopupConfiguration method WHEN variation is true and error occurs', () => {
        // given
        spyOn( mockConversionService, 'registerConversionsWithClickId' ).and.returnValue( throwError( new Error() ) );
        spyOn( underTest, 'setRegisterSuccessPopupConfiguration' ).and.stub();
        spyOn( underTest, 'setRegisterFailPopupConfiguration' ).and.stub();

        // when
        underTest.confirmRegisterProcess( true );

        // then
        expect( mockConversionService.registerConversionsWithClickId ).toHaveBeenCalledWith( underTest.conditions );
        expect( underTest.setRegisterSuccessPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.setRegisterFailPopupConfiguration ).toHaveBeenCalled();
    });

    it( 'Method confirmRegisterProcess SHOULD not call any methods WHEN variation is false', () => {
        // given
        spyOn( mockConversionService, 'registerConversionsWithClickId' ).and.returnValue( of( false ) );
        spyOn( underTest, 'setRegisterSuccessPopupConfiguration' ).and.stub();
        spyOn( underTest, 'setRegisterFailPopupConfiguration' ).and.stub();

        // when
        underTest.confirmRegisterProcess( false );

        // then
        expect( mockConversionService.registerConversionsWithClickId ).not.toHaveBeenCalled();
        expect( underTest.setRegisterSuccessPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.setRegisterFailPopupConfiguration ).not.toHaveBeenCalled();
    });

    it( 'Method register SHOULD call setRegisterConfirmPopupConfiguration and email WHEN email exists', () => {
        // given
        const email = 'staff@email.com';
        underTest.selectedCountryCode = countryCode;
        const file = createMockFile();
        underTest.files = [file];
        spyOn( mockStaffAccountService, 'getEmail' ).and.returnValue( of( email ) );
        spyOn( underTest, 'setRegisterConfirmPopupConfiguration' ).and.stub();

        // when
        underTest.register();

        // then
        expect( underTest.email ).toBe( email );
        expect( mockStaffAccountService.getEmail ).toHaveBeenCalled();
        expect( underTest.setRegisterConfirmPopupConfiguration ).toHaveBeenCalled();
        expect( underTest.conditions.selectedCountryCode ).toBe( countryCode );
        expect( underTest.conditions.uploadedFile ).toBe( file );
    });

    it( 'Method register SHOULD call setEmailCheckPopupConfiguration method WHEN email does not exists', () => {
        // given
        underTest.selectedCountryCode = countryCode;
        const file = createMockFile();
        underTest.files = [file];
        spyOn( mockStaffAccountService, 'getEmail' ).and.returnValue( of( null ) );
        spyOn( underTest, 'setEmailCheckPopupConfiguration' ).and.stub();

        // when
        underTest.register();

        // then
        expect( underTest.email ).toBe( '' );
        expect( mockStaffAccountService.getEmail ).toHaveBeenCalled();
        expect( underTest.setEmailCheckPopupConfiguration ).toHaveBeenCalled();
        expect( underTest.conditions.selectedCountryCode ).toBe( countryCode );
        expect( underTest.conditions.uploadedFile ).toBe( file );
    });

    it( 'Method register SHOULD not call any methods WHEN error occurs', () => {
        // given
        underTest.selectedCountryCode = countryCode;
        const file = createMockFile();
        underTest.files = [file];
        spyOn( mockStaffAccountService, 'getEmail' ).and.returnValue( throwError( new Error() ) );
        spyOn( underTest, 'setRegisterConfirmPopupConfiguration' ).and.stub();
        spyOn( underTest, 'setEmailCheckPopupConfiguration' ).and.stub();

        // when
        underTest.register();

        // then
        expect( mockStaffAccountService.getEmail ).toHaveBeenCalled();
        expect( underTest.setRegisterConfirmPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.setEmailCheckPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.conditions.selectedCountryCode ).toBe( countryCode );
        expect( underTest.conditions.uploadedFile ).toBe( file );
    });

    it( 'Method setTodayAsDefault SHOULD set selectedConfirmationDate correctly WHEN called', () => {
        // given
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( '2019-02-17' );

        // when
        underTest.setTodayAsDefault();

        // then
        expect( underTest.conditions.selectedConfirmationDate ).toBe( '2019-02-17' );
    });

    it( 'Method setRegisterConfirmPopupConfiguration SHOULD set correct registerConfirmPopupConfiguration WHEN called', () => {
        // given
        underTest.conditions.selectedConfirmationDate = '2019-02-17';
        underTest.email = 'staff@email.com';
        underTest.conversionCount = 5;
        spyOn( underTest, 'convertToLongDateFormat' ).and.returnValue( 'Feb 17th, 2019' );
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( of( localizedString ) );
        const message: { [key: string]: number | string } = {
            ['confirmationDate']: 'Feb 17th, 2019',
            ['email']: 'staff@email.com',
            ['conversionCount']: 5,
        };

        // when
        underTest.setRegisterConfirmPopupConfiguration();

        // then
        expect( underTest.registerConfirmPopupConfiguration.title ).toBe( conversionPopupTitleOptions.updateTitle );
        expect( underTest.registerConfirmPopupConfiguration.actionConfirmationButtonName ).toBe( conversionPopupActionsButtonName.confirmation );
        expect( underTest.registerConfirmPopupConfiguration.actionCancellationButtonName ).toBe( conversionPopupActionsButtonName.cancellation );
        expect( underTest.registerConfirmPopupConfiguration.actionConfirmationButtonClass ).toBe( conversionPopupActionsButtonClass.xsW30 );
        expect( underTest.registerConfirmPopupConfiguration.isActionConfirmationButtonLeft ).toBeFalsy();
        expect( underTest.isShowRegisterConfirmPopup ).toBeTruthy();
        expect( mockLocalizationService.localizeWithParameters ).toHaveBeenCalledWith( 'registerConfirmMessage', message );
        expect( underTest.registerConfirmPopupConfiguration.messageWithInnerHtml ).toBe( localizedString );
    });

    it( 'Method setEmailCheckPopupConfiguration SHOULD set correct emailCheckPopupConfiguration WHEN called', () => {
        // given
        const message: { [key: string]: number | string } = {
            ['updateStaffEmailUrl']: 'http://localhost:8080/istools/s/account-setting'
        };
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( of( localizedString ) );

        // when
        underTest.setEmailCheckPopupConfiguration();

        // then
        expect( underTest.emailCheckPopupConfiguration.title ).toBe( conversionPopupTitleOptions.updateTitle );
        expect( underTest.emailCheckPopupConfiguration.actionConfirmationButtonName ).toBe( defaultPopupActionsButtonName.confirmation );
        expect( underTest.emailCheckPopupConfiguration.actionConfirmationButtonClass ).toBe( conversionPopupActionsButtonClass.xsW30 );
        expect( underTest.emailCheckPopupConfiguration.isActionConfirmationButtonLeft ).toBeFalsy();
        expect( underTest.isShowEmailCheckPopup ).toBeTruthy();
        expect( mockLocalizationService.localizeWithParameters ).toHaveBeenCalledWith( 'updateEmailMessage', message );
        expect( underTest.emailCheckPopupConfiguration.messageWithInnerHtml ).toBe( localizedString );
    });

    it( 'Method setRegisterSuccessPopupConfiguration SHOULD set correct updateSuccessPopupConfiguration WHEN called', () => {
        // when
        underTest.setRegisterSuccessPopupConfiguration();

        // then
        expect( underTest.registerSuccessPopupConfiguration.title ).toBe( conversionPopupTitleOptions.requestAcceptedTitle );
        expect( underTest.registerSuccessPopupConfiguration.actionConfirmationButtonName ).toBe( defaultPopupActionsButtonName.confirmation );
        expect( underTest.registerSuccessPopupConfiguration.actionConfirmationButtonClass ).toBe( conversionPopupActionsButtonClass.xsW30 );
        expect( underTest.registerSuccessPopupConfiguration.isActionConfirmationButtonLeft ).toBeFalsy();
        expect( underTest.registerSuccessPopupConfiguration.message ).toBe( conversionUpdateMessages.registerSuccessMessage );
        expect( underTest.isShowRegisterSuccessPopup ).toBeTruthy();
    });

    it( 'Method setRegisterFailPopupConfiguration SHOULD set correct registerFailPopupConfiguration WHEN called', () => {
        const error: any = {
            status: 400,
            error: { errorMessage: 'error message' }
        };
        const message: { [key: string]: string } = {
            [conversionUpdateFailParamNames.errorCode]: error.status,
            [conversionUpdateFailParamNames.errorMessage]: error.error.errorMessage
        };
        underTest.localizationUpdateFailMessage = 'updateFailMessage';
        spyOn( underTest, 'convertToLongDateFormat' ).and.returnValue( 'Feb 17th, 2019' );
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( of( localizedString ) );

        // when
        underTest.setRegisterFailPopupConfiguration( error );

        // then
        expect( underTest.registerFailPopupConfiguration.title ).toBe( conversionPopupTitleOptions.requestFailedTitle );
        expect( underTest.registerFailPopupConfiguration.actionConfirmationButtonName ).toBe( defaultPopupActionsButtonName.confirmation );
        expect( underTest.registerFailPopupConfiguration.actionConfirmationButtonClass ).toBe( conversionPopupActionsButtonClass.xsW30 );
        expect( underTest.registerFailPopupConfiguration.isActionConfirmationButtonLeft ).toBeFalsy();
        expect( underTest.isShowRegisterFailPopup ).toBeTruthy();
        expect( mockLocalizationService.localizeWithParameters ).toHaveBeenCalledWith( 'updateFailMessage', message );
        expect( underTest.registerFailPopupConfiguration.messageWithInnerHtml ).toBe( localizedString );
    });
});
