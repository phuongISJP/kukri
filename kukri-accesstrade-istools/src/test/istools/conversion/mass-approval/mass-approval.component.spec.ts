import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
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
    Item,
    LocalizationService,
    MassApprovalService,
    MonthlyClosureService,
    MomentService,
    PermissionService,
    StaffAccountService,
    DateRangePickerService,
    ClosureTargetMonth,
    conversionPermissions
} from '../../../../app';
import { Response, ResponseOptions } from "@angular/http";
import { MassApprovalComponent } from 'src/app/istools/conversion/mass-approval/mass-approval.component';
import * as moment from 'moment';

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
    localizeWithParameters( localizationString: string, parameters = {} ): Observable<string> {
        return of( "" );
    }
    localize( localizationString: string ): Observable<string> {
        return of( "" );
    }
};

class MockMomentService {
    readonly longDateFormat: string = 'MMM DD, YYYY';
    getDateToday() {
    }
    getMoment() {
    }
    formatDate() {
    }
    getMomentDate() {
    }
    getStartDateOfMonth(month) {
        return month + "-01";
    }
};

class MockMonthlyClosureService {
    getClosedMonths() {}
};

class MockPermissionService {
    hasPermission() {}
};

class MockStaffAccountService {
    getEmail(): Observable<string> {
        return null;
    }
};

class MockDateRangePickerService {
    generateDateSinglePickerOptions( date: string, previousDateAvailable: number,
        nextDateAvailable: number, dateFormat: string ): any {
        return null;
    }
}

describe( 'MassApprovalComponent Test', () => {
    let underTest: MassApprovalComponent;
    const mockCampaignService = new MockCampaignService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockMonthlyClosureService = new MockMonthlyClosureService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockPermissionService = new MockPermissionService();
    const mockMassApprovalService = new MockMassApprovalService();
    const mockLocalizationService = new MockLocalizationService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const localizedString = 'localizedString';

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: MonthlyClosureService, useValue: mockMonthlyClosureService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: StaffAccountService, useValue: mockStaffAccountService },
                { provide: MassApprovalService, useValue: mockMassApprovalService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService }
            ]
        } );
    } );

    beforeEach( inject( [CampaignService, CountryService, MomentService, MonthlyClosureService,
        PermissionService, StaffAccountService, MassApprovalService, LocalizationService, DateRangePickerService],
        ( campaignService: CampaignService,
            countryService: CountryService,
            momentService: MomentService,
            monthlyClosureService: MonthlyClosureService,
            permissionService: PermissionService,
            staffAccountService: StaffAccountService,
            massApprovalService: MassApprovalService,
            localizationService: LocalizationService,
            dateRangePickerService: DateRangePickerService ) => {
            underTest = new MassApprovalComponent( campaignService, countryService, momentService,
                monthlyClosureService, permissionService, staffAccountService, massApprovalService, localizationService, dateRangePickerService );
        } ) );

    it( 'Method ngOnInit SHOULD call methods correctly WHEN isCountrySelectionEnabled is true', () => {
        // given
        underTest.isCountrySelectionEnabled = true;
        spyOn( underTest, 'init' ).and.stub();
        spyOn( underTest, 'setTodayAsDefault' ).and.stub();
        spyOn( underTest, 'setLastDayOfClosedMonth' ).and.stub();
        spyOn( underTest, 'loadCampaigns' ).and.stub();
        spyOn( underTest, 'hasMassActionApproveCsvShowPermission' ).and.stub();
        spyOn( underTest, 'setDateRangePicker' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.init ).toHaveBeenCalled();
        expect( underTest.setTodayAsDefault ).toHaveBeenCalled();
        expect( underTest.hasMassActionApproveCsvShowPermission ).toHaveBeenCalled();
        expect( underTest.setLastDayOfClosedMonth ).not.toHaveBeenCalled();
        expect( underTest.loadCampaigns ).not.toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call methods correctly WHEN isCountrySelectionEnabled is false', () => {
        // given
        env.countryCode = 'ID';
        underTest.isCountrySelectionEnabled = false;
        spyOn( underTest, 'init' ).and.stub();
        spyOn( underTest, 'setTodayAsDefault' ).and.stub();
        spyOn( underTest, 'setLastDayOfClosedMonth' ).and.stub();
        spyOn( underTest, 'loadCampaigns' ).and.stub();
        spyOn( underTest, 'hasMassActionApproveCsvShowPermission' ).and.stub();
        spyOn( underTest, 'setDateRangePicker' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.init ).not.toHaveBeenCalled();
        expect( underTest.setLastDayOfClosedMonth ).toHaveBeenCalled();
        expect( underTest.loadCampaigns ).toHaveBeenCalled();
        expect( underTest.setTodayAsDefault ).toHaveBeenCalled();
        expect( underTest.hasMassActionApproveCsvShowPermission ).toHaveBeenCalled();
        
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

    it( 'Method closeSuccessPopup SHOULD set IDs and selected campaign as null WHEN called', () => {
        // given
        underTest.conditions = new ConversionMassApprovalConditions();
        underTest.conditions.selectedCampaignName = 'selected campaign';
        underTest.conditions.selectedCampaignId = 1;
        underTest.selectedCampaign = new Item('selected campaign', 1);
        underTest.conditions.ids = 'id list';

        // when
        underTest.closeSuccessPopup();

        // then
        expect( underTest.selectedCampaign ).toBeNull();
        expect( underTest.conditions.selectedCampaignId ).toBeNull();
        expect( underTest.conditions.selectedCampaignName ).toBeNull();
        expect( underTest.conditions.ids ).toBe('');
    } );

    it( 'Method idsFormatter SHOULD set ids correctly WHEN called', () => {
        // given
        underTest.conditions = new ConversionMassApprovalConditions();
        underTest.conditions.ids = '     a12 3\n\n\n   6 54\n';
        const expected = 'a123\n654';

        // when
        underTest.idsFormatter();

        // then
        expect( underTest.conditions.ids ).toBe( expected );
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

    it( 'Method setUpdateConfirmPopupConfiguration SHOULD set correct updateConfirmPopupConfiguration WHEN status is not pending', () => {
        // given
        underTest.conditions.selectedConversionStatus = conversionStatus.approved;
        underTest.conditions.selectedConfirmationDate = '2019-02-17';
        underTest.conditions.ids = '12\n324\n6789';
        underTest.email = 'staff@email.com';
        spyOn( underTest, 'convertToLongDateFormat' ).and.returnValue( 'Feb 17th, 2019' );
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( of( localizedString ) );
        const message: { [key: string]: number | string } = {
            ['conversionStatus']: 'APPROVED',
            ['confirmationDate']: 'Feb 17th, 2019',
            ['conversionIds']: 3,
            ['email']: 'staff@email.com'
        };

        // when
        underTest.setUpdateConfirmPopupConfiguration();

        // then
        expect( underTest.updateConfirmPopupConfiguration.title ).toBe( conversionPopupTitleOptions.updateTitle );
        expect( underTest.updateConfirmPopupConfiguration.actionConfirmationButtonName ).toBe( conversionPopupActionsButtonName.confirmation );
        expect( underTest.updateConfirmPopupConfiguration.actionCancellationButtonName ).toBe( conversionPopupActionsButtonName.cancellation );
        expect( underTest.updateConfirmPopupConfiguration.actionConfirmationButtonClass ).toBe( conversionPopupActionsButtonClass.xsW30 );
        expect( underTest.updateConfirmPopupConfiguration.isActionConfirmationButtonLeft ).toBeFalsy();
        expect( underTest.isShowUpdateConfirmPopup ).toBeTruthy();
        expect( mockLocalizationService.localizeWithParameters ).toHaveBeenCalledWith( 'updateConfirmMessage', message );
        expect( underTest.updateConfirmPopupConfiguration.messageWithInnerHtml ).toBe( localizedString );
    } );

    it( 'Method setUpdateConfirmPopupConfiguration SHOULD set correct updateConfirmPopupConfiguration WHEN status is pending', () => {
        // given
        underTest.conditions.selectedConversionStatus = conversionStatus.pending;
        underTest.conditions.selectedConfirmationDate = '2019-02-17';
        underTest.conditions.ids = '12\n324\n6789';
        underTest.email = 'staff@email.com';
        spyOn( underTest, 'convertToLongDateFormat' ).and.returnValue( 'Feb 17th, 2019' );
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( of( localizedString ) );
        const message: { [key: string]: number | string } = {
            ['conversionStatus']: 'PENDING',
            ['conversionIds']: 3,
            ['email']: 'staff@email.com'
        };

        // when
        underTest.setUpdateConfirmPopupConfiguration();

        // then
        expect( underTest.updateConfirmPopupConfiguration.title ).toBe( conversionPopupTitleOptions.updateTitle );
        expect( underTest.updateConfirmPopupConfiguration.actionConfirmationButtonName ).toBe( conversionPopupActionsButtonName.confirmation );
        expect( underTest.updateConfirmPopupConfiguration.actionCancellationButtonName ).toBe( conversionPopupActionsButtonName.cancellation );
        expect( underTest.updateConfirmPopupConfiguration.actionConfirmationButtonClass ).toBe( conversionPopupActionsButtonClass.xsW30 );
        expect( underTest.updateConfirmPopupConfiguration.isActionConfirmationButtonLeft ).toBeFalsy();
        expect( underTest.isShowUpdateConfirmPopup ).toBeTruthy();
        expect( mockLocalizationService.localizeWithParameters ).toHaveBeenCalledWith( 'updateConfirmMessageIgnoreConfirmmationDate', message );
        expect( underTest.updateConfirmPopupConfiguration.messageWithInnerHtml ).toBe( localizedString );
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
        let error: any = new Response( new ResponseOptions() );
        error.status = 400;
        error.error = new Error();
        error.error.errorMessage = 'error message';
        const message: { [key: string]: number | string} = {
            ['errorCode']: 400,
            ['errorMessage']: 'error message'
        };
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
        expect( mockLocalizationService.localizeWithParameters ).toHaveBeenCalledWith( 'updateFailMessage', message );
        expect( underTest.updateFailPopupConfiguration.messageWithInnerHtml ).toBe( localizedString );
    } );

    it( 'Method setDateRangePicker SHOULD call generateDateSinglePickerOptions WHEN called', fakeAsync(() => {
        // given
        const date = '2020-07-13';
        const closedMonth = [new ClosureTargetMonth('ID', '2020-07')];
        spyOn( mockMonthlyClosureService, 'getClosedMonths' ).and.returnValue(of(closedMonth));
        spyOn( underTest, 'getMinDate' ).and.returnValue('2020-07-01');
        spyOn( mockMomentService, 'getMoment' ).and.returnValue(moment(date));
        spyOn( mockMomentService, 'getMomentDate' ).and.returnValue(moment('2020-07-01'));
        spyOn( mockDateRangePickerService, 'generateDateSinglePickerOptions' ).and.stub();

        // when
        underTest.setDateRangePicker();
        tick(50);

        // then
        expect( underTest.customDate ).toBe('2020-07-01');
        expect( mockDateRangePickerService.generateDateSinglePickerOptions ).toHaveBeenCalledWith('2020-07-01', 12, -90, 'MMM DD, YYYY');
    }));

    it( 'Method getMinDate SHOULD return correct min date WHEN called', () => {
        // given
        const closedMonth = [new ClosureTargetMonth('ID', '2020-07'), new ClosureTargetMonth('TH', '2020-03'),
                new ClosureTargetMonth('VN', '2019-12'), new ClosureTargetMonth('SG', '2020-03')];

        // when
        const actual = underTest.getMinDate(closedMonth);

        // then
        expect( actual ).toBe( '2019-12-01' );
    } );

    it( 'Method hasMassActionApproveCsvShowPermission SHOULD set hasPermissionOfActionApproveCsv and hasPermissionOfApprovedToPendingOrRejected and hasPermissionOfPendingToApprovedOrRejected and hasPermissionOfRejectedToPendingOrApproved correctly WHEN has all permission', () => {
        // given
        spyOn(mockPermissionService, 'hasPermission').and.returnValue(of(true));

        // when
        underTest.hasMassActionApproveCsvShowPermission();

        // then

        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'action_approval:confirmed_date_update_csv' );
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'developer:approved_to_pending_or_rejected' );
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'developer:rejected_to_pending_or_approved' );
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'action_approval:mass_action_approve_csv' );
        expect( underTest.hasPermissionOfActionApproveCsv ).toBeTruthy();
        expect( underTest.hasPermissionOfApprovedToPendingOrRejected ).toBeTruthy();
        expect( underTest.hasPermissionOfPendingToApprovedOrRejected ).toBeTruthy();
        expect( underTest.hasPermissionOfRejectedToPendingOrApproved ).toBeTruthy();
        expect(underTest.hasPermission).toBeTruthy();
    } );

    it( 'Method hasMassActionApproveCsvShowPermission SHOULD hasPermission and not set error message  WHEN hasPermissionOfApprovedToPendingOrRejected and hasPermissionOfPendingToApprovedOrRejected and hasPermissionOfRejectedToPendingOrApproved and not hasPermissionOfActionApproveCsv', () => {
        // given
        spyOn(mockPermissionService, 'hasPermission')
            .withArgs('action_approval:confirmed_date_update_csv').and.returnValue(of(false))
            .withArgs('developer:approved_to_pending_or_rejected').and.returnValue(of(true))
            .withArgs('developer:rejected_to_pending_or_approved').and.returnValue(of(true))
            .withArgs('action_approval:mass_action_approve_csv' ).and.returnValue(of(true));
        spyOn(underTest, 'initStatusWithPermission').and.stub();

        // when
        underTest.hasMassActionApproveCsvShowPermission();

        // then

        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'action_approval:confirmed_date_update_csv' );
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'developer:approved_to_pending_or_rejected' );
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'developer:rejected_to_pending_or_approved' );
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'action_approval:mass_action_approve_csv' );
        expect( underTest.hasPermissionOfActionApproveCsv ).toBeFalsy();
        expect( underTest.hasPermissionOfApprovedToPendingOrRejected ).toBeTruthy();
        expect( underTest.hasPermissionOfPendingToApprovedOrRejected ).toBeTruthy();
        expect( underTest.hasPermissionOfRejectedToPendingOrApproved ).toBeTruthy();
        expect(underTest.hasPermission).toBeTruthy();
        expect(underTest.errorMessage).toBe(undefined);
        expect(underTest.initStatusWithPermission).toHaveBeenCalled();

    } );

    it( 'Method hasMassActionApproveCsvShowPermission SHOULD set error message WHEN has not all permission', () => {
        // given
        spyOn(mockPermissionService, 'hasPermission')
            .withArgs('action_approval:confirmed_date_update_csv').and.returnValue(of(false))
            .withArgs('developer:approved_to_pending_or_rejected').and.returnValue(of(false))
            .withArgs('developer:rejected_to_pending_or_approved').and.returnValue(of(false))
            .withArgs('action_approval:mass_action_approve_csv' ).and.returnValue(of(false));
        spyOn(underTest,'initStatusWithPermission').and.stub();

        // when
        underTest.hasMassActionApproveCsvShowPermission();

        // then

        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'action_approval:confirmed_date_update_csv' );
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'developer:approved_to_pending_or_rejected' );
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'developer:rejected_to_pending_or_approved' );
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'action_approval:mass_action_approve_csv' );
        expect( underTest.hasPermissionOfActionApproveCsv ).toBeFalsy();
        expect( underTest.hasPermissionOfApprovedToPendingOrRejected ).toBeFalsy();
        expect( underTest.hasPermissionOfPendingToApprovedOrRejected ).toBeFalsy();
        expect( underTest.hasPermissionOfRejectedToPendingOrApproved ).toBeFalsy();
        expect(underTest.hasPermission).toBeFalsy();
        expect(underTest.errorMessage).toBe(conversionPermissions.noPermissions);
        expect(underTest.initStatusWithPermission).not.toHaveBeenCalled();
    } );

    it( 'Method hasMassActionApproveCsvShowPermission SHOULD set error message WHEN hasPermissionOfActionApproveCsv and not hasPermissionOfApprovedToPendingOrRejected and not hasPermissionOfPendingToApprovedOrRejected and not hasPermissionOfRejectedToPendingOrApproved', () => {
        // given
        spyOn(mockPermissionService, 'hasPermission')
            .withArgs('action_approval:confirmed_date_update_csv').and.returnValue(of(true))
            .withArgs('developer:approved_to_pending_or_rejected').and.returnValue(of(false))
            .withArgs('developer:rejected_to_pending_or_approved').and.returnValue(of(false))
            .withArgs('action_approval:mass_action_approve_csv' ).and.returnValue(of(false));
        spyOn(underTest,'initStatusWithPermission').and.stub();

        // when
        underTest.hasMassActionApproveCsvShowPermission();

        // then
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'action_approval:confirmed_date_update_csv' );
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'developer:approved_to_pending_or_rejected' );
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'developer:rejected_to_pending_or_approved' );
        expect( mockPermissionService.hasPermission ).toHaveBeenCalledWith( 'action_approval:mass_action_approve_csv' );
        expect( underTest.hasPermissionOfActionApproveCsv ).toBeTruthy();
        expect( underTest.hasPermissionOfApprovedToPendingOrRejected ).toBeFalsy();
        expect( underTest.hasPermissionOfPendingToApprovedOrRejected ).toBeFalsy();
        expect( underTest.hasPermissionOfRejectedToPendingOrApproved ).toBeFalsy();
        expect(underTest.hasPermission).toBeFalsy();
        expect(underTest.errorMessage).toBe(conversionPermissions.noPermissions);
        expect(underTest.initStatusWithPermission).not.toHaveBeenCalled();
    } );

    it( 'Method initStatusWithPermission SHOULD set selectedConversionStatus is approved WHEN hasPermissionOfRejectedToPendingOrApproved', () => {
        // given
        underTest.hasPermissionOfRejectedToPendingOrApproved = true;

        // when
        underTest.initStatusWithPermission();

        // then
        expect(underTest.conditions.selectedConversionStatus).toBe(conversionStatus.approved);
    } );

    it( 'Method initStatusWithPermission SHOULD set selectedConversionStatus is approved WHEN not hasPermissionOfRejectedToPendingOrApproved and hasPermissionOfPendingToApprovedOrRejected', () => {
        // given
        underTest.hasPermissionOfRejectedToPendingOrApproved = false;
        underTest.hasPermissionOfPendingToApprovedOrRejected = true;

        // when
        underTest.initStatusWithPermission();

        // then
        expect(underTest.conditions.selectedConversionStatus).toBe(conversionStatus.approved);
    } );

    it( 'Method initStatusWithPermission SHOULD set selectedConversionStatus is rejected WHEN not hasPermissionOfRejectedToPendingOrApproved and not hasPermissionOfPendingToApprovedOrRejected and hasPermissionOfApprovedToPendingOrRejected', () => {
        // given
        underTest.hasPermissionOfRejectedToPendingOrApproved = false;
        underTest.hasPermissionOfPendingToApprovedOrRejected = false;
        underTest.hasPermissionOfApprovedToPendingOrRejected = true;

        // when
        underTest.initStatusWithPermission();

        // then
        expect(underTest.conditions.selectedConversionStatus).toBe(conversionStatus.rejected);
    } );
} );