import { inject, TestBed } from '@angular/core/testing';
import {
    AlertService,
    BonusService,
    BonusSettingDetails,
    bonusType,
    calculateType,
    CountryService,
    CreateBonusSettingComponent,
    CreateBonusSettingRequest,
    DateRangePickerService,
    FileService,
    LocalizationService,
    MomentService,
    PermissionService,
    Settings,
    SharedFunctions,
    StaffAccountService
} from '../../../../../app';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup } from '@angular/forms';
import { Observable, of, throwError } from 'rxjs';

class MockBonusService {
    insertBonusSetting(): Observable<any> {
        return new Observable();
    }

    getBonusSettingDetails(): Observable<any> {
        return new Observable();
    }
}

class MockFileService {
}

class MockCountryService {
}

class MockLocalizationService {

}

class MockMomentService {
    longDateFormat: string = 'MMM DD, YYYY';
    slashDateFormat: string = 'YYYY/MM/DD';

    getDateToday() {
    }
    formatDate( date: string, format: string ) {}
}

class MockPermissionService {
}

class MockStaffAccountService {
}

class MockDateRangePickerService {
    generateDateSinglePickerOptions( date: string, previousPaymentDateAvailable: number, nextPaymentDateAvailable: number, dateFormat: string ): any {
        return null;
    }
}

class MockMatDialogRef {
    close( data: any ) {
    }
}

class MockAlertService {
    showSuccess( message: string ) {
    }

    showError( message: string ) {
    }
}

class MockMatDialogData {
}

class MockSharedFunctions {
    transformTextToNumberList( text: string ): number[] {
        return [];
    }
    sortingBonusSettings(settings: Settings) {
        return [];
    }
}

describe( 'CreateBonusSettingComponent Test', () => {
    let underTest: CreateBonusSettingComponent;
    const mockBonusService = new MockBonusService();
    const mockFileService = new MockFileService();
    const mockCountryService = new MockCountryService();
    const mockLocalizationService = new MockLocalizationService();
    const mockMomentService = new MockMomentService();
    const mockPermissionService = new MockPermissionService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockDateRangePickerService = new MockDateRangePickerService();
    const mockMatDialogRef = new MockMatDialogRef();
    const mockAlertService = new MockAlertService();
    const mockMatDialogData = new MockMatDialogData();
    const mockSharedFunctions = new MockSharedFunctions();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: BonusService, useValue: mockBonusService },
                { provide: FileService, useValue: mockFileService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: PermissionService, useValue: mockPermissionService },
                { provide: StaffAccountService, useValue: mockStaffAccountService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: MatDialogRef, useValue: mockMatDialogRef },
                { provide: AlertService, useValue: mockAlertService },
                { provide: MAT_DIALOG_DATA, useValue: mockMatDialogData },
                { provide: SharedFunctions, useValue: mockSharedFunctions }
            ]
        } );
    } );

    beforeEach( inject( [
            BonusService,
            FileService,
            CountryService,
            LocalizationService,
            MomentService,
            PermissionService,
            StaffAccountService,
            DateRangePickerService,
            MatDialogRef,
            AlertService,
            MAT_DIALOG_DATA,
            SharedFunctions],
        ( bonusService: BonusService,
          fileService: FileService,
          countryService: CountryService,
          localizationService: LocalizationService,
          momentService: MomentService,
          permissionService: PermissionService,
          staffAccountService: StaffAccountService,
          dateRangePickerService: DateRangePickerService,
          dialogRef: MatDialogRef<CreateBonusSettingComponent>,
          alertService: AlertService,
          data: any,
          fn: SharedFunctions
        ) => {
            underTest = new CreateBonusSettingComponent(
                bonusService,
                fileService,
                countryService,
                localizationService,
                momentService,
                permissionService,
                staffAccountService,
                dateRangePickerService,
                dialogRef,
                alertService,
                data,
                fn
            );
        } ) );
    it( 'Method ngOnInit SHOULD initialize the form and set date picker WHEN initialization', () => {
        // given
        spyOn( underTest, 'initForm' ).and.callThrough();
        spyOn( underTest, 'setSingleDatePicker' ).and.callThrough();
        spyOn( underTest, 'onBonusTypeChange' ).and.callThrough();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initForm ).toHaveBeenCalled();
        expect( underTest.setSingleDatePicker ).toHaveBeenCalled();
        expect( underTest.onBonusTypeChange ).toHaveBeenCalled();
    } );

    it( 'Method initForm SHOULD initialize the form with default values and validators', () => {
        // given
        underTest.createBonusSettingForm = new FormGroup( {} );

        // when
        underTest.initForm();

        // then
        expect( underTest.createBonusSettingForm.get( 'bonusType' ).value ).toBe( underTest.bonusTypes[0].value );
        expect( underTest.createBonusSettingForm.get( 'campaignId' ).validator ).toBeTruthy();
        expect( underTest.createBonusSettingForm.get( 'calculationType' ).value ).toBe( underTest.calculateTypes[0].value );
        expect( underTest.createBonusSettingForm.get( 'bonusOn' ).value ).toBe( underTest.bonusOns[0].value );
        expect( underTest.createBonusSettingForm.get( 'budgetCap' ).validator ).toBeTruthy();
        expect( underTest.createBonusSettingForm.get( 'siteIds' ).validator ).toBeTruthy();
        expect( underTest.createBonusSettingForm.get( 'paymentBy' ).value ).toBe( underTest.paymentBy[0].value );
        expect( underTest.createBonusSettingForm.get( 'rewardTargetMonthFrom' ).value ).toBeNull();
        expect( underTest.createBonusSettingForm.get( 'rewardTargetMonthTo' ).value ).toBeNull();
        expect( underTest.createBonusSettingForm.get( 'settings' ).value ).toEqual( [] );
    } );

    it( 'Method closePopup SHOULD close the dialog WHEN called', () => {
        // given
        mockMatDialogRef.close = jasmine.createSpy( 'close' );

        // when
        underTest.closePopup();

        // then
        expect( underTest.dialogRef.close ).toHaveBeenCalledWith();
    } );

    it( 'Method getSettingConfig SHOULD update settings control value WHEN called', () => {
        // given
        underTest.createBonusSettingForm = new FormGroup( {
            settings: new FormControl( [] )
        } );
        const value1 = {
            bonusSettingDetailsId: 1,
            greaterThanEqual: 1,
            lessThan: 2,
            publisherBonus: 3,
            atBonus: 4,
            merchantAgentBonus: 5,
            publisherAgentBonus: 6
        };
        const value2 = {
            bonusSettingDetailsId: 7,
            greaterThanEqual: 7,
            lessThan: 8,
            publisherBonus: 9,
            atBonus: 10,
            merchantAgentBonus: 11,
            publisherAgentBonus: 12
        };
        const settings = [value1, value2];

        // when
        underTest.getSettingConfig( settings );

        // then
        expect( underTest.settingsControl.value ).toEqual( settings );
    } );

    it( 'Method setSingleDatePicker SHOULD set today\'s date for rewardTargetMonthFrom and rewardTargetMonthTo', () => {
        // given
        underTest.createBonusSettingForm = new FormGroup( {
            rewardTargetMonthFrom: new FormControl( null ),
            rewardTargetMonthTo: new FormControl( null ),
        } );
        const today = '2023-10-01';
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( today );

        // when
        underTest.setSingleDatePicker();

        // then
        expect( underTest.rewardTargetMonthFromControl.value ).toBe( today );
        expect( underTest.rewardTargetMonthToControl.value ).toBe( today );
    } );

    it( 'Method setSingleDatePicker SHOULD generate date single picker options with correct parameters', () => {
        // given
        underTest.createBonusSettingForm = new FormGroup( {
            rewardTargetMonthFrom: new FormControl( null ),
            rewardTargetMonthTo: new FormControl( null ),
        } );
        const today = '2023-10-01';
        spyOn( mockMomentService, 'getDateToday' ).and.returnValue( today );
        spyOn( mockDateRangePickerService, 'generateDateSinglePickerOptions' ).and.callThrough();

        // when
        underTest.setSingleDatePicker();

        // then
        expect( mockDateRangePickerService.generateDateSinglePickerOptions ).toHaveBeenCalledWith(
            today,
            underTest.previousDateAvailable,
            underTest.nextDateAvailable,
            mockMomentService.longDateFormat
        );
    } );

    it( 'Method onSubmit SHOULD set isLoading to true and call insertBonusSetting on submit', () => {
        // given
        underTest.createBonusSettingForm = new FormGroup( {
            bonusType: new FormControl( 'FIXED' ),
            campaignId: new FormControl( 342 ),
            calculationType: new FormControl( calculateType.fixed ),
            bonusOn: new FormControl( 'PUBLISHER_REWARD_APPROVED' ),
            budgetCap: new FormControl( 1000 ),
            siteIds: new FormControl( '1\n2\n3' ),
            paymentBy: new FormControl( 'AT' ),
            rewardTargetMonthFrom: new FormControl( '2023-01-01' ),
            rewardTargetMonthTo: new FormControl( '2023-12-31' ),
            settings: new FormControl( [
                {
                    greaterThanEqual: new FormControl( 1 ),
                    lessThan: new FormControl( 2 ),
                    publisherBonus: new FormControl( 3 ),
                    atBonus: new FormControl( 4 ),
                    merchantAgentBonus: new FormControl( 5 ),
                    publisherAgentBonus: new FormControl( 6 )
                },
                {
                    greaterThanEqual: new FormControl( 7 ),
                    lessThan: new FormControl( null ),
                    publisherBonus: new FormControl( 9 ),
                    atBonus: new FormControl( 10 ),
                    merchantAgentBonus: new FormControl( 11 ),
                    publisherAgentBonus: new FormControl( 12 )
                }
            ] ),
        } );
        const payload = new CreateBonusSettingRequest(
            'FIXED',
            342,
            [1, 2, 3],
            '2023-01-01',
            '2023-12-31',
            'AT',
            'PUBLISHER_REWARD_APPROVED',
            1000,
            calculateType.fixed,
            [
                {
                    bonusSettingDetailsId: 1,
                    greaterThanEqual: 1,
                    lessThan: 2,
                    publisherBonus: 3,
                    atBonus: 4,
                    merchantAgentBonus: 5,
                    publisherAgentBonus: 6
                },
                {
                    bonusSettingDetailsId: 7,
                    greaterThanEqual: 7,
                    lessThan: null,
                    publisherBonus: 9,
                    atBonus: 10,
                    merchantAgentBonus: 11,
                    publisherAgentBonus: 12
                }
            ]
        );
        const bonusSettingId = 100;
        const response = { body: bonusSettingId };
        const expectedBonusSettingDetail = new BonusSettingDetails();
        spyOn( mockBonusService, 'insertBonusSetting' ).and.returnValue( of( response ) );
        spyOn( mockAlertService, 'showSuccess' ).and.stub();
        spyOn( underTest, 'prepareCreatePayload' ).withArgs( underTest.createBonusSettingForm.value ).and.returnValue( payload );
        spyOn( mockBonusService, 'getBonusSettingDetails' ).and.returnValue( of( expectedBonusSettingDetail ) );
        mockMatDialogRef.close = jasmine.createSpy( 'close' );

        // when
        underTest.onSubmit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockBonusService.insertBonusSetting ).toHaveBeenCalledWith( payload );
        expect( mockBonusService.getBonusSettingDetails ).toHaveBeenCalledWith( bonusSettingId );
        expect( mockAlertService.showSuccess ).toHaveBeenCalledWith( 'Create bonus setting successfully' );
        expect( mockMatDialogRef.close ).toHaveBeenCalledWith( expectedBonusSettingDetail );
    } );

    it( 'Method onSubmit SHOULD set isLoading to false and show error message on submit failure', () => {
        // given
        const errorMessage = 'Error occurred';
        underTest.createBonusSettingForm = new FormGroup( {} );
        spyOn( mockBonusService, 'insertBonusSetting' ).and.returnValue( throwError( { error: { errorMessage } } ) );
        spyOn( mockAlertService, 'showError' ).and.callThrough();

        // when
        underTest.onSubmit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockAlertService.showError ).toHaveBeenCalledWith( errorMessage );
    } );

    it ('Method onSubmit SHOULD show error message when siteIds exceed maximum limit', () => {
        // given
        underTest.maxSiteIds = 3;
        underTest.createBonusSettingForm = new FormGroup( {
            siteIds: new FormControl( '1\n2\n3\n4' )
        } );
        spyOn( mockSharedFunctions, 'transformTextToNumberList' ).and.returnValue( [1, 2, 3, 4] );
        spyOn( mockBonusService, 'insertBonusSetting' ).and.stub();
        spyOn( mockAlertService, 'showError' ).and.stub();

        // when
        underTest.onSubmit();

        // then
        expect( mockAlertService.showError ).toHaveBeenCalledWith( 'The maximum number of site ids is 3' );
        expect( mockBonusService.insertBonusSetting ).not.toHaveBeenCalled();
    });

    it( 'Method prepareCreatePayload SHOULD prepare payload with correct values', () => {
        // given
        const formData = {
            bonusType: 'type1',
            campaignId: '123',
            siteIds: '1,2,3',
            rewardTargetMonthFrom: '2023-01-01',
            rewardTargetMonthTo: '2023-12-31',
            paymentBy: 'payment1',
            bonusOn: 'bonus1',
            budgetCap: '1000',
            calculationType: 'calc1',
            settings: []
        };
        spyOn( mockSharedFunctions, 'transformTextToNumberList' ).and.returnValue( [1, 2, 3] );
        spyOn( mockSharedFunctions, 'sortingBonusSettings').and.returnValue([]);

        // when
        const actual = underTest.prepareCreatePayload( formData );

        // then
        expect( actual ).toEqual( new CreateBonusSettingRequest(
            'type1',
            123,
            [1, 2, 3],
            '2023-01-01',
            '2023-12-31',
            'payment1',
            'bonus1',
            1000,
            'calc1',
            []
        ) );
        expect(mockSharedFunctions.sortingBonusSettings).toHaveBeenCalledWith(formData.settings);
    } );

    it( 'Method prepareCreatePayload SHOULD prepare payload with duration when provided', () => {
        // given
        const formData = {
            bonusType: 'type1',
            campaignId: '123',
            siteIds: '1,2,3',
            rewardTargetMonthFrom: '2023-01-01',
            rewardTargetMonthTo: '2023-12-31',
            paymentBy: 'payment1',
            bonusOn: 'bonus1',
            budgetCap: '1000',
            calculationType: 'calc1',
            settings: [],
            duration: 'monthly'
        };
        const settings = [];
        spyOn( mockSharedFunctions, 'transformTextToNumberList' ).and.returnValue( [1, 2, 3] );
        spyOn( mockSharedFunctions, 'sortingBonusSettings').and.returnValue(settings);

        // when
        const actual = underTest.prepareCreatePayload( formData );

        // then
        expect( actual ).toEqual( Object.assign( new CreateBonusSettingRequest(
            'type1',
            123,
            [1, 2, 3],
            '2023-01-01',
            '2023-12-31',
            'payment1',
            'bonus1',
            1000,
            'calc1',
            []
        ), { durationType: 'monthly' } ) );
        expect( mockSharedFunctions.sortingBonusSettings).toHaveBeenCalledWith(formData.settings);
    } );

    it( 'Method onRewardTargetMonthFromSelected SHOULD set rewardTargetMonthFrom control value on selection', () => {
        // given
        const event = {start: '2023-01-01'};
        const date = '2023-01-01';
        underTest.createBonusSettingForm = new FormGroup( {
            rewardTargetMonthFrom: new FormControl( null )
        } );
        spyOn(mockMomentService, 'formatDate').and.returnValue(date);

        // when
        underTest.onRewardTargetMonthFromSelected( event );

        // then
        expect( underTest.rewardTargetMonthFromControl.value ).toBe( event.start );
        expect( mockMomentService.formatDate ).toHaveBeenCalledWith( event.start );
    } );

    it( 'Method onRewardTargetMonthToSelected SHOULD set rewardTargetMonthTo control value on selection', () => {
        // given
        const event = {end: '2023-12-31'};
        const date = '2023-12-31';
        underTest.createBonusSettingForm = new FormGroup( {
            rewardTargetMonthTo: new FormControl( null )
        } );
        spyOn( mockMomentService, 'formatDate' ).and.returnValue( date );

        // when
        underTest.onRewardTargetMonthToSelected( event );

        // then
        expect( underTest.rewardTargetMonthToControl.value ).toBe( event.end );
        expect( mockMomentService.formatDate ).toHaveBeenCalledWith( event.end );
    } );

    it('Method onBonusTypeChang SHOULD add duration control and set bonusOns to fixedBonusOns when bonusType is fixed', () => {
        // given
        underTest.createBonusSettingForm = new FormGroup({
            bonusType: new FormControl(''),
            bonusOn: new FormControl(''),
            duration: new FormControl('')
        });
        const bonusTypeControl = underTest.createBonusSettingForm.get('bonusType');
        bonusTypeControl.setValue(bonusType.conversion);
        spyOn(bonusTypeControl.valueChanges, 'subscribe').and.callFake((callback) => {
            callback(bonusType.fixed);
        });
        spyOn(underTest.createBonusSettingForm, 'addControl').and.stub();

        // when
        underTest.onBonusTypeChange();

        // then
        expect(underTest.isShowDurations).toBeTruthy();
        expect(underTest.createBonusSettingForm.contains('duration')).toBeTruthy();
        expect(underTest.bonusOns).toEqual(underTest.fixedBonusOns);
        expect(underTest.bonusOnControl.value).toEqual('CONVERSION_COUNT_APPROVED');
    });

    it('Method onBonusTypeChange SHOULD remove duration control and set bonusOns to conversionBonusOns when bonusType is conversion', () => {
        // given
        underTest.createBonusSettingForm = new FormGroup({
            bonusType: new FormControl(''),
            bonusOn: new FormControl(''),
            duration: new FormControl('')
        });
        const bonusTypeControl = underTest.createBonusSettingForm.get('bonusType');
        bonusTypeControl.setValue(bonusType.fixed);
        spyOn(bonusTypeControl.valueChanges, 'subscribe').and.callFake((callback) => {
            callback(bonusType.conversion);
        });
        spyOn(underTest.createBonusSettingForm, 'removeControl').and.callThrough();

        // when
        underTest.onBonusTypeChange();

        // then
        expect(underTest.createBonusSettingForm.contains('duration')).toBeFalsy();
        expect(underTest.isShowDurations).toBeFalsy();
        expect(underTest.bonusOns).toEqual(underTest.conversionBonusOns);
        expect(underTest.bonusOnControl.value).toBe('PUBLISHER_REWARD_APPROVED');
    });

    it( 'Method scrollToBottom SHOULD scroll to bottom of dialog content', () => {
        // given
        underTest.dialogContent = {
            nativeElement: {
                scrollTop: 0,
                scrollHeight: 100
            }
        };

        // when
        underTest.scrollToBottom();

        // then
        expect( underTest.dialogContent.nativeElement.scrollTop ).toBe( 100 );
    } );

    it('Method settingFormInvalid SHOULD set settings control to invalid when event is true', () => {
        // given
        underTest.createBonusSettingForm = new FormGroup({
            settings: new FormControl(null)
        });

        // when
        underTest.settingFormInvalid(true);

        // then
        expect(underTest.settingsControl.errors).toEqual({ settingInvalid: true });
    });

    it('Method settingFormInvalid SHOULD set settings control to null when event is false', () => {
        // given
        underTest.createBonusSettingForm = new FormGroup({
            settings: new FormControl(null)
        });

        // when
        underTest.settingFormInvalid(false);

        // then
        expect(underTest.settingsControl.errors).toBeNull();
    });
} );
