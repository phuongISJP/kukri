import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import {
    CampaignService,
    CountryService,
    DateRangePickerService,
    LocalizationService,
    MomentService,
    MonthlyClosureService,
    PaymentMassUpdateConditions,
    PaymentMassUpdateService,
    PermissionService,
    StaffAccountService
} from '../../../../app';
import {
    PaymentMassUpdateComponent
} from 'src/app/istools/conversion/payment-mass-update/payment-mass-update.component';

class MockCampaignService {
}

class MockPaymentMassUpdateService {
    updatePayment( conditions: PaymentMassUpdateConditions ): Observable<any> {
        return null;
    }
}

class MockCountryService {
    getActiveCountries(): Observable<any> {
        return null;
    }

    getStaffCountryCode(): Observable<any> {
        return null;
    }
}

class MockLocalizationService {
    localizeWithParameters( localizationString: string, parameters = {} ): Observable<string> {
        return of( '' );
    }

    localize( localizationString: string ): Observable<string> {
        return of( '' );
    }
}

class MockMomentService {
    longDateFormat = 'MMM DD, YYYY';
    getDateToday() {
    }

    getDateDaysBefore( numberOfDaysBefore: number ) {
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
    generateDateSinglePickerOptions(
        date: string,
        previousPaymentDateAvailable: number,
        nextPaymentDateAvailable: number,
        dateFormat: string ): any {
        return null;
    }
}

const countries = [{
    code: 'ID',
    name: 'Indonesia',
    zoneId: 'Asia/Jakarta'
}, { code: 'MY', name: 'Malaysia', zoneId: 'Asia/Kuala_Lumpur' }];
describe( 'PaymentMassUpdateComponent Test', () => {
    let underTest: PaymentMassUpdateComponent;
    const mockCampaignService = new MockCampaignService();
    const mockCountryService = new MockCountryService();
    const mockMomentService = new MockMomentService();
    const mockMonthlyClosureService = new MockMonthlyClosureService();
    const mockStaffAccountService = new MockStaffAccountService();
    const mockPermissionService = new MockPermissionService();
    const mockPaymentMassUpdateService = new MockPaymentMassUpdateService();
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
                {
                    provide: PaymentMassUpdateService,
                    useValue: mockPaymentMassUpdateService
                },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService }
            ]
        } );
    } );

    beforeEach( inject( [CampaignService, CountryService, MomentService, MonthlyClosureService,
            PermissionService, StaffAccountService, PaymentMassUpdateService, LocalizationService,
            DateRangePickerService],
        ( campaignService: CampaignService,
          countryService: CountryService,
          momentService: MomentService,
          monthlyClosureService: MonthlyClosureService,
          permissionService: PermissionService,
          staffAccountService: StaffAccountService,
          paymentMassUpdateService: PaymentMassUpdateService,
          localizationService: LocalizationService,
          dateRangePickerService: DateRangePickerService ) => {
            underTest = new PaymentMassUpdateComponent( campaignService, countryService, momentService,
                monthlyClosureService, permissionService, staffAccountService, paymentMassUpdateService,
                localizationService, dateRangePickerService );
        } ) );

    it( 'Method ngOnInit SHOULD call methods correctly WHEN isCountrySelectionEnabled is true', () => {
        // given
        underTest.isCountrySelectionEnabled = true;
        spyOn( underTest, 'hasAccess' ).and.stub();
        spyOn( underTest, 'initCountryCode' ).and.stub();
        spyOn( underTest, 'setDateRangePicker' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.hasAccess ).toHaveBeenCalled();
        expect( underTest.initCountryCode ).toHaveBeenCalled();
        expect( underTest.setDateRangePicker ).toHaveBeenCalled();
    } );

    it( 'Method initCountryCode SHOULD set correct values for some variables WHEN error does not occurs and country selector is enabled', () => {
        // given
        underTest.isCountrySelectionEnabled = true;
        const countryCode = 'countryCode';
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( of( countries ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( of( countryCode ) );

        // when
        underTest.initCountryCode();

        // then
        expect( underTest.selectedCountryCode ).toBe( 'countryCode' );
        expect( underTest.countries ).toEqual( countries );
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( 'Method initCountryCode SHOULD set correct values for some variables WHEN error occurs', () => {
        // given
        spyOn( mockCountryService, 'getActiveCountries' ).and.returnValue( of( countries ) );
        spyOn( mockCountryService, 'getStaffCountryCode' ).and.returnValue( throwError( 'error' ) );
        spyOn( underTest, 'loadCampaigns' ).and.stub();

        // when
        underTest.initCountryCode();

        // then
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.countries ).toEqual( [] );
        expect( underTest.selectedCountryCode ).toBe( '' );
    } );

    it( 'Method confirmUpdateProcess SHOULD call confirmUpdateProcessBase WHEN called', () => {
        // given
        const isConfirmed = true;
        const updateSuccessMessage = 'updateSuccessMessage';
        spyOn( underTest, 'setSuccessPopupConfiguration' ).and.stub();
        const doNext = () => underTest.setSuccessPopupConfiguration( updateSuccessMessage );
        const updatePayment = mockPaymentMassUpdateService.updatePayment( underTest.conditions );
        spyOn( underTest, 'confirmUpdateProcessBase' ).and.stub();

        // when
        underTest.confirmUpdateProcess( isConfirmed );

        // then
        expect( underTest.confirmUpdateProcessBase ).toHaveBeenCalled();
    } );

    it( 'Method closeEmailCheckPopup SHOULD set isShowEmailCheckPopup false WHEN called', () => {
        // given
        underTest.isShowEmailCheckPopup = true;

        // when
        underTest.closeEmailCheckPopup();

        // then
        expect( underTest.isShowEmailCheckPopup ).toBeFalsy();
    } );

    it( 'Method closeFailPopup SHOULD set isShowFailPopup false WHEN called', () => {
        // given
        underTest.isShowFailPopup = true;

        // when
        underTest.closeFailPopup();

        // then
        expect( underTest.isShowFailPopup ).toBeFalsy();
    } );

    it( 'Method closeSuccessPopup SHOULD set ids is empty and isShowSuccessPopup false WHEN called', () => {
        // given
        underTest.isShowSuccessPopup = true;

        // when
        underTest.closeSuccessPopup();

        // then
        expect( underTest.conditions.ids ).toBe( '' );
        expect( underTest.isShowSuccessPopup ).toBeFalsy();
    } );

    it( 'Method update SHOULD set conditions data and call updateBase WHEN called', () => {
        // given
        spyOn( underTest, 'updateBase' ).and.stub();
        underTest.selectedCountryCode = 'ID';
        underTest.today = '2020-07-10';

        // when
        underTest.update();

        // then
        expect( underTest.conditions.countryCode ).toBe( 'ID' );
        expect( underTest.conditions.selectedPaidDate ).toBe( '2020-07-10' );
        expect( underTest.updateBase ).toHaveBeenCalled();
    } );

    it( 'Method createUpdateConfirmMessage SHOULD create correct message WHEN called', () => {
        // given
        const confirmMessage = of( localizedString );
        underTest.conditions.selectedPaidDate = '2020-02-17';
        underTest.conditions.ids = '12\n324\n6789';
        underTest.email = 'staff@email.com';
        spyOn( underTest, 'convertToLongDateFormat' ).and.returnValue( 'Feb 17th, 2020' );
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( confirmMessage );
        const message: { [key: string]: number | string } = {
            ['paidDate']: 'Feb 17th, 2020',
            ['invoiceNumbers']: 3,
            ['email']: 'staff@email.com',
            ['paymentStatus']: 'Paid'
        };

        // when
        const actual = underTest.createUpdateConfirmMessage();

        // then
        expect( mockLocalizationService.localizeWithParameters ).toHaveBeenCalledWith( 'paymentUpdateConfirmMessage', message );
        expect( actual ).toEqual( confirmMessage );
    } );

    it( 'Method setDateRangePicker SHOULD call generateDateSinglePickerOptions WHEN called', () => {
        // given
        spyOn(mockMomentService, 'getDateToday').and.returnValue('2020-07-13');
        spyOn(mockDateRangePickerService, 'generateDateSinglePickerOptions').and.stub();

        // when
        underTest.setDateRangePicker();

        // then
        expect(mockDateRangePickerService.generateDateSinglePickerOptions).toHaveBeenCalledWith(
            '2020-07-13',
            underTest.previousPaymentDateAvailable,
            underTest.nextPaymentDateAvailable,
            mockMomentService.longDateFormat
        );
    } );
} );
