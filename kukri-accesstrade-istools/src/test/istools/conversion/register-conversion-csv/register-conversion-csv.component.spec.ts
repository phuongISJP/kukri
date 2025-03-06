import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import {
    CampaignService,
    conversionPopupActionsButtonClass,
    conversionPopupActionsButtonName,
    conversionPopupTitleOptions,
    ConversionService, conversionUpdateFailParamNames,
    conversionUpdateMessages,
    CountryService,
    DateRangePickerService,
    defaultPopupActionsButtonName,
    LocalizationService,
    MomentService,
    MonthlyClosureService,
    PermissionService,
    StaffAccountService
} from '../../../../app';

import {
    RegisterConversionCsvConditions
} from 'src/app/shared/models/conversion/register-conversion-csv-conditions.model';
import {
    RegisterConversionCsvComponent
} from 'src/app/istools/conversion/register-conversion-csv/register-conversion-csv.component';
import { ElementRef } from '@angular/core';

class MockCampaignService {
}

class MockConversionService {
    registerConversionsCsv( conditions: RegisterConversionCsvConditions ): Observable<boolean> {
        return null;
    }
}

class MockCountryService {
}

class MockLocalizationService {
    localizeWithParameters( localizationString: string, parameters = {} ): Observable<string> {
        return of( '' );
    }

    localize( localizationString: string ): Observable<string> {
        return of( "" );
    }
}

class MockMomentService {
    getDateToday() {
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

class MockElementRef implements ElementRef {
    nativeElement = { 'value': '' };
}

class MockDateRangePickerService {
}

describe( 'RegisterConversionCsvComponent Test', () => {
    let underTest: RegisterConversionCsvComponent;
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
    const createMockFile = ( fileName: string = 'fileName' ): File => {
        const blob = new Blob( [''], { type: 'text/html' } );
        blob['lastModifiedDate'] = '';
        blob['name'] = fileName;
        return <File>blob;
    };

    beforeEach( () => {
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
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
            ]
        } );
    } );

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
            underTest = new RegisterConversionCsvComponent( campaignService, countryService, momentService,
                monthlyClosureService, permissionService, staffAccountService, conversionService,
                localizationService, dateRangePickerService );
            underTest.uploadFileInput = new MockElementRef();
        } ) );

    it( 'Method ngOnInit SHOULD call hasAccess WHEN called', () => {
        // given
        spyOn( underTest, 'hasAccess' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.hasAccess ).toHaveBeenCalled();
    } );


    it( 'Method confirmRegisterProcess SHOULD call setRegisterSuccessPopupConfiguration method WHEN variation is true and success register', () => {
        // given
        spyOn( mockConversionService, 'registerConversionsCsv' ).and.returnValue( of( true ) );
        spyOn( underTest, 'setRegisterSuccessPopupConfiguration' ).and.stub();
        spyOn( underTest, 'setRegisterFailPopupConfiguration' ).and.stub();

        // when
        underTest.confirmRegisterProcess( true );

        // then
        expect( mockConversionService.registerConversionsCsv ).toHaveBeenCalledWith( underTest.conditions );
        expect( underTest.setRegisterSuccessPopupConfiguration ).toHaveBeenCalled();
        expect( underTest.setRegisterFailPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.isShowRegisterConfirmPopup ).toBeFalsy();
        expect( underTest.uploadFileInput.nativeElement.value ).toBe( '' );
    } );

    it( 'Method confirmRegisterProcess SHOULD call setRegisterFailPopupConfiguration method WHEN variation is true and error occurs', () => {
        // given
        spyOn( mockConversionService, 'registerConversionsCsv' ).and.returnValue( throwError( new Error() ) );
        spyOn( underTest, 'setRegisterSuccessPopupConfiguration' ).and.stub();
        spyOn( underTest, 'setRegisterFailPopupConfiguration' ).and.stub();

        // when
        underTest.confirmRegisterProcess( true );

        // then
        expect( mockConversionService.registerConversionsCsv ).toHaveBeenCalledWith( underTest.conditions );
        expect( underTest.setRegisterSuccessPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.setRegisterFailPopupConfiguration ).toHaveBeenCalled();
        expect( underTest.uploadFileInput.nativeElement.value ).toBe( '' );
    } );

    it( 'Method confirmRegisterProcess SHOULD not call any methods WHEN variation is false', () => {
        // given
        spyOn( mockConversionService, 'registerConversionsCsv' ).and.returnValue( of( false ) );
        spyOn( underTest, 'setRegisterSuccessPopupConfiguration' ).and.stub();
        spyOn( underTest, 'setRegisterFailPopupConfiguration' ).and.stub();

        // when
        underTest.confirmRegisterProcess( false );

        // then
        expect( mockConversionService.registerConversionsCsv ).not.toHaveBeenCalled();
        expect( underTest.setRegisterSuccessPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.setRegisterFailPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.isShowRegisterConfirmPopup ).toBeFalsy();
        expect( underTest.uploadFileInput.nativeElement.value ).toBe( '' );
    } );

    it( 'Method register SHOULD call setRegisterConfirmPopupConfiguration and email WHEN email exists', () => {
        // given
        const email = 'staff@email.com';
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

        expect( underTest.conditions.uploadedFile ).toBe( file );
    } );

    it( 'Method register SHOULD call setEmailCheckPopupConfiguration method WHEN email does not exists', () => {
        // given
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

        expect( underTest.conditions.uploadedFile ).toBe( file );
    } );

    it( 'Method register SHOULD not call any methods WHEN error occurs', () => {
        // given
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

        expect( underTest.conditions.uploadedFile ).toBe( file );
    } );


    it( 'Method setRegisterConfirmPopupConfiguration SHOULD set correct registerConfirmPopupConfiguration WHEN called', () => {
        // given
        underTest.email = 'staff@email.com';
        underTest.conversionCount = 5;
        spyOn( underTest, 'convertToLongDateFormat' ).and.returnValue( 'Aug 1st, 2022' );
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( of( localizedString ) );
        const message: { [key: string]: number | string } = {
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
        expect( mockLocalizationService.localizeWithParameters ).toHaveBeenCalledWith( 'registerConfirmMessageCsv', message );
        expect( underTest.registerConfirmPopupConfiguration.messageWithInnerHtml ).toBe( localizedString );
    } );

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
    } );

    it( 'Method setRegisterSuccessPopupConfiguration SHOULD set correct updateSuccessPopupConfiguration WHEN called', () => {
        // when
        underTest.setRegisterSuccessPopupConfiguration();

        // then
        expect( underTest.registerSuccessPopupConfiguration.title ).toBe( conversionPopupTitleOptions.requestAcceptedTitle );
        expect( underTest.registerSuccessPopupConfiguration.actionConfirmationButtonName ).toBe( defaultPopupActionsButtonName.confirmation );
        expect( underTest.registerSuccessPopupConfiguration.actionConfirmationButtonClass ).toBe( conversionPopupActionsButtonClass.xsW30 );
        expect( underTest.registerSuccessPopupConfiguration.isActionConfirmationButtonLeft ).toBeFalsy();
        expect( underTest.registerSuccessPopupConfiguration.messageWithInnerHtml ).toBe( conversionUpdateMessages.registerSuccessMessage );
        expect( underTest.isShowRegisterSuccessPopup ).toBeTruthy();
    } );

    it( 'Method setRegisterFailPopupConfiguration SHOULD set correct registerFailPopupConfiguration WHEN called', () => {
        // given
        const error: any = {
            status: 400,
            error: { errorMessage: 'error message' }
        };
        const message: { [key: string]: string } = {
            [conversionUpdateFailParamNames.errorCode]: error.status,
            [conversionUpdateFailParamNames.errorMessage]: error.error.errorMessage
        };
        underTest.localizationUpdateFailMessage = 'updateFailMessage';
        spyOn(mockLocalizationService, 'localizeWithParameters').and.returnValue(of(localizedString));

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
    } );
} );
