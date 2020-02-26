import { TestBed, inject } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs'
import { env } from "../../../../environments/environment";
import {
    CampaignService,
    CountryService,
    ConversionMassApprovalConditions,
    conversionPopupActionsButtonClass,
    conversionPopupActionsButtonName,
    conversionPopupTitleOptions,
    conversionStatus,
    conversionUpdateMessages,
    defaultPopupActionsButtonName,
    LocalizationService,
    MassApprovalService,
    MonthlyClosureService,
    MomentService,
    StaffAccountService
} from '../../../../app';
import { Response, ResponseOptions } from "@angular/http";
import { MassApprovalComponent } from 'src/app/istools/conversion/mass-approval/mass-approval.component';

class MockCampaignService {
};

class MockMassApprovalService {
    updateConversionStatus( conditions: ConversionMassApprovalConditions ): Observable<any> {
        return null;
    }
};

class MockCountryService {
};

class MockLocalizationService {
    localizeWithParameters() {
    }
};

class MockMomentService {
    getDateToday() {
    }
};

class MockMonthlyClosureService {
};

class MockStaffAccountService {
    getEmail(): Observable<string> {
        return null;
    }
};

describe( 'MassApprovalComponent Test', () => {
    let underTest: MassApprovalComponent;
    const mockCampaignService = new MockCampaignService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockMonthlyClosureService = new MockMonthlyClosureService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockMassApprovalService = new MockMassApprovalService();
    const mockLocalizationService = new MockLocalizationService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: MonthlyClosureService, useValue: mockMonthlyClosureService },
                { provide: StaffAccountService, useValue: mockStaffAccountService },
                { provide: MassApprovalService, useValue: mockMassApprovalService },
                { provide: LocalizationService, useValue: mockLocalizationService },
            ]
        } );
    } );

    beforeEach( inject( [CampaignService, CountryService, MomentService,
        MonthlyClosureService, StaffAccountService, MassApprovalService, LocalizationService],
        ( campaignService: CampaignService,
            countryService: CountryService,
            momentService: MomentService,
            monthlyClosureService: MonthlyClosureService,
            staffAccountService: StaffAccountService,
            massApprovalService: MassApprovalService,
            localizationService: LocalizationService ) => {
            underTest = new MassApprovalComponent( campaignService, countryService, momentService,
                monthlyClosureService, staffAccountService, massApprovalService, localizationService );
        } ) );

    it( 'Method ngOnInit SHOULD call methods correctly WHEN isCountrySelectionEnabled is True', () => {
        // given
        underTest.isCountrySelectionEnabled = true;
        spyOn( underTest, 'init' ).and.stub();
        spyOn( underTest, 'setTodayAsDefault' ).and.stub();
        spyOn( underTest, 'setLastDayOfClosedMonth' ).and.stub();
        spyOn( underTest, 'loadCampaigns' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.init ).toHaveBeenCalled();
        expect( underTest.setTodayAsDefault ).toHaveBeenCalled();
        expect( underTest.setLastDayOfClosedMonth ).not.toHaveBeenCalled();
        expect( underTest.loadCampaigns ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call methods correctly WHEN isCountrySelectionEnabled is False', () => {
        // given
        env.countryCode = "ID";
        underTest.isCountrySelectionEnabled = false;
        spyOn( underTest, 'init' ).and.stub();
        spyOn( underTest, 'setTodayAsDefault' ).and.stub();
        spyOn( underTest, 'setLastDayOfClosedMonth' ).and.stub();
        spyOn( underTest, 'loadCampaigns' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.init ).not.toHaveBeenCalled();
        expect( underTest.setLastDayOfClosedMonth ).toHaveBeenCalled();
        expect( underTest.loadCampaigns ).toHaveBeenCalled();
        expect( underTest.setTodayAsDefault ).toHaveBeenCalled();
    } );

    it( 'Method confirmUpdateProcess SHOULD call setUpdateSuccessPopupConfiguration method WHEN variation is true and success update', () => {
        // given
        spyOn( mockMassApprovalService, 'updateConversionStatus' ).and.returnValue( of( 'update result' ) );
        spyOn( underTest, 'setUpdateSuccessPopupConfiguration' ).and.stub();
        spyOn( underTest, 'setUpdateFailPopupConfiguration' ).and.stub();

        // when
        underTest.confirmUpdateProcess( true );

        // then
        expect( mockMassApprovalService.updateConversionStatus ).toHaveBeenCalledWith( underTest.conditions );
        expect( underTest.setUpdateSuccessPopupConfiguration ).toHaveBeenCalled();
        expect( underTest.setUpdateFailPopupConfiguration ).not.toHaveBeenCalled();
    } );

    it( 'Method confirmUpdateProcess SHOULD call setUpdateFailPopupConfiguration method WHEN variation is true and error occurs', () => {
        // given
        spyOn( mockMassApprovalService, 'updateConversionStatus' ).and.returnValue( throwError( new Error() ) );
        spyOn( underTest, 'setUpdateSuccessPopupConfiguration' ).and.stub();
        spyOn( underTest, 'setUpdateFailPopupConfiguration' ).and.stub();

        // when
        underTest.confirmUpdateProcess( true );

        // then
        expect( mockMassApprovalService.updateConversionStatus ).toHaveBeenCalledWith( underTest.conditions );
        expect( underTest.setUpdateSuccessPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.setUpdateFailPopupConfiguration ).toHaveBeenCalled();
    } );

    it( 'Method confirmUpdateProcess SHOULD not call any methods WHEN variation is false', () => {
        // given
        spyOn( mockMassApprovalService, 'updateConversionStatus' ).and.returnValue( of( 'update result' ) );
        spyOn( underTest, 'setUpdateSuccessPopupConfiguration' ).and.stub();
        spyOn( underTest, 'setUpdateFailPopupConfiguration' ).and.stub();

        // when
        underTest.confirmUpdateProcess( false );

        // then
        expect( mockMassApprovalService.updateConversionStatus ).not.toHaveBeenCalled();
        expect( underTest.setUpdateSuccessPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.setUpdateFailPopupConfiguration ).not.toHaveBeenCalled();
    } );

    it( 'Method update SHOULD call setUpdateConfirmPopupConfiguration and email WHEN email exists', () => {
        // given
        const email = 'staff@email.com';
        spyOn( mockStaffAccountService, 'getEmail' ).and.returnValue( of( email ) );
        spyOn( underTest, 'setUpdateConfirmPopupConfiguration' ).and.stub();

        // when
        underTest.update();

        // then
        expect( underTest.email ).toBe( email );
        expect( mockStaffAccountService.getEmail ).toHaveBeenCalled();
        expect( underTest.setUpdateConfirmPopupConfiguration ).toHaveBeenCalled();
    } );

    it( 'Method update SHOULD call setEmailCheckPopupConfiguration method WHEN email does not exists', () => {
        // given
        spyOn( mockStaffAccountService, 'getEmail' ).and.returnValue( of( null ) );
        spyOn( underTest, 'setEmailCheckPopupConfiguration' ).and.stub();

        // when
        underTest.update();

        // then
        expect( underTest.email ).toBe( '' );
        expect( mockStaffAccountService.getEmail ).toHaveBeenCalled();
        expect( underTest.setEmailCheckPopupConfiguration ).toHaveBeenCalled();
    } );

    it( 'Method update SHOULD not call any methods WHEN error occurs', () => {
        // given
        spyOn( mockStaffAccountService, 'getEmail' ).and.returnValue( throwError( new Error() ) );
        spyOn( underTest, 'setUpdateConfirmPopupConfiguration' ).and.stub();
        spyOn( underTest, 'setEmailCheckPopupConfiguration' ).and.stub();

        // when
        underTest.update();

        // then
        expect( mockStaffAccountService.getEmail ).toHaveBeenCalled();
        expect( underTest.setUpdateConfirmPopupConfiguration ).not.toHaveBeenCalled();
        expect( underTest.setEmailCheckPopupConfiguration ).not.toHaveBeenCalled();
    } );

    it( 'Method setTodayAsDefault SHOULD set selectedConfirmationDate correctly WHEN called', () => {
        // given
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( '2019-02-17' );

        // when
        underTest.setTodayAsDefault();

        // then
        expect( underTest.conditions.selectedConfirmationDate ).toBe( '2019-02-17' );
    } );

    it( 'Method setUpdateConfirmPopupConfiguration SHOULD set correct updateConfirmPopupConfiguration WHEN called', () => {
        // given
        const localizedString = "message";
        underTest.conditions.selectedConversionStatus = conversionStatus.approved;
        underTest.conditions.selectedConfirmationDate = '2019-02-17';
        underTest.conditions.ids = '12|324|6789';
        underTest.email = 'staff@email.com';
        spyOn( underTest, 'convertToLongDateFormat' ).and.returnValue( 'Feb 17th, 2019' );
        spyOn( mockLocalizationService, "localizeWithParameters" ).and.returnValue( of( localizedString ) );

        // when
        underTest.setUpdateConfirmPopupConfiguration();

        // then
        expect( underTest.updateConfirmPopupConfiguration.title ).toBe( conversionPopupTitleOptions.updateTitle );
        expect( underTest.updateConfirmPopupConfiguration.actionConfirmationButtonName ).toBe( conversionPopupActionsButtonName.confirmation );
        expect( underTest.updateConfirmPopupConfiguration.actionCancellationButtonName ).toBe( conversionPopupActionsButtonName.cancellation );
        expect( underTest.updateConfirmPopupConfiguration.actionConfirmationButtonClass ).toBe( conversionPopupActionsButtonClass.xsW30 );
        expect( underTest.updateConfirmPopupConfiguration.isActionConfirmationButtonLeft ).toBeFalsy();
        expect( underTest.isShowUpdateConfirmPopup ).toBeTruthy();
        expect( underTest.updateConfirmPopupConfiguration.message ).toBe( localizedString );
    } );

    it( 'Method setEmailCheckPopupConfiguration SHOULD set correct emailCheckPopupConfiguration WHEN called', () => {
        // given
        let localizedString = 'message';
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( of( localizedString ) );

        // when
        underTest.setEmailCheckPopupConfiguration();

        // then
        expect( underTest.emailCheckPopupConfiguration.title ).toBe( conversionPopupTitleOptions.updateTitle );
        expect( underTest.emailCheckPopupConfiguration.actionConfirmationButtonName ).toBe( defaultPopupActionsButtonName.confirmation );
        expect( underTest.emailCheckPopupConfiguration.actionConfirmationButtonClass ).toBe( conversionPopupActionsButtonClass.xsW30 );
        expect( underTest.emailCheckPopupConfiguration.isActionConfirmationButtonLeft ).toBeFalsy();
        expect( underTest.isShowEmailCheckPopup ).toBeTruthy();
        expect( underTest.emailCheckPopupConfiguration.message ).toBe( localizedString );
    } );

    it( 'Method setUpdateSuccessPopupConfiguration SHOULD set correct updateSuccessPopupConfiguration WHEN called', () => {
        // when
        underTest.setUpdateSuccessPopupConfiguration();

        // then
        expect( underTest.updateSuccessPopupConfiguration.title ).toBe( conversionPopupTitleOptions.requestAcceptedTitle );
        expect( underTest.updateSuccessPopupConfiguration.actionConfirmationButtonName ).toBe( defaultPopupActionsButtonName.confirmation );
        expect( underTest.updateSuccessPopupConfiguration.actionConfirmationButtonClass ).toBe( conversionPopupActionsButtonClass.xsW30 );
        expect( underTest.updateSuccessPopupConfiguration.isActionConfirmationButtonLeft ).toBeFalsy();
        expect( underTest.updateSuccessPopupConfiguration.message ).toBe( conversionUpdateMessages.updateSuccessMessage );
        expect( underTest.isShowUpdateSuccessPopup ).toBeTruthy();
    } );

    it( 'Method setUpdateFailPopupConfiguration SHOULD set correct updateFailPopupConfiguration WHEN called', () => {
        // given
        let localizedString = 'message';
        let error = new Response( new ResponseOptions() );

        spyOn( underTest, 'convertToLongDateFormat' ).and.returnValue( 'Feb 17th, 2019' );
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( of( localizedString ) );

        // when
        underTest.setUpdateFailPopupConfiguration( error );

        // then
        expect( underTest.updateFailPopupConfiguration.title ).toBe( conversionPopupTitleOptions.requestFailedTitle );
        expect( underTest.updateFailPopupConfiguration.actionConfirmationButtonName ).toBe( defaultPopupActionsButtonName.confirmation );
        expect( underTest.updateFailPopupConfiguration.actionConfirmationButtonClass ).toBe( conversionPopupActionsButtonClass.xsW30 );
        expect( underTest.updateFailPopupConfiguration.isActionConfirmationButtonLeft ).toBeFalsy();
        expect( underTest.isShowUpdateFailPopup ).toBeTruthy();
        expect( underTest.updateFailPopupConfiguration.message ).toBe( localizedString );
    } );

} );