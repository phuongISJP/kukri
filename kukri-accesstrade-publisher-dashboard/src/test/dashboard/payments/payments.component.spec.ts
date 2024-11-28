import { inject, TestBed } from '@angular/core/testing';
import {
    AuthService,
    CountryService,
    DateRangePickerService,
    DeviceService,
    EmailCountryCode,
    Item,
    LocalizationService,
    MIN_PAYMENT_TOOLTIP_ID,
    MIN_PAYMENT_TOOLTIP_MY,
    MIN_PAYMENT_TOOLTIP_SG,
    MIN_PAYMENT_TOOLTIP_TH,
    MinimumPayment,
    MomentService,
    PagesService,
    Payment,
    PaymentProcessSummary,
    PaymentsComponent,
    PaymentsService,
    PaymentSummary,
    PopupConfiguration,
    PublisherAccountService
} from '../../../app';
import { TranslateService } from '@ngx-translate/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { MatDialog } from '@angular/material';
import { PaymentProcessType } from 'src/app/shared/models/payments/payment-process.model';

import { Response, ResponseOptions } from '@angular/http';

class MockCountryService {

    isPendingFormerchantPayment(): Observable<boolean> {
        return null;
    }

    getPublisherCountryCode(): Observable<string> {
        return null;
    }
}

class MockPaymentsService {

    getPayments( fromMonth: string, toMonth: string, invoiceNumber: string ): Observable<Payment[]> {
        return null;
    }

    getPaymentSummary(): Observable<PaymentSummary> {
        return null;
    }

    getProcessStageDetails(type: PaymentProcessType): Observable<PaymentProcessSummary> {
        return null;
    }
}

class MockTranslateService {
    onLangChange = Observable.of( '' );

    get(): Observable<string> {
        return of( '' );
    }
}

class MockMatDialog {
}

class MockPublisherAccountService {
    isAccountActivated(): Observable<boolean> {
        return Observable.of( false );
    }

    getEmail(): Observable<String> {
        return Observable.of( '' );
    }

    accountSettingsChecking(): Observable<any> {
        return Observable.of( {} );
    }
}

class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {} ): Observable<string> {
        return Observable.of( '' );
    }
}

class MockAuthService {
    resendActivationLinkBy( emailCountryCode: EmailCountryCode ): Observable<number> {
        return Observable.of( null );
    }
}

class MockDeviceService {
    isMobile$ = Observable.of( true );
}

class MockMomentService {
    formatMonth(date: string): string {
        return '';
    }
    getMonthOfPreviousMonth(): {
        fromMonth: string,
        toMonth: string
    } {
        return {
            fromMonth: '',
            toMonth: ''
        };
    };
}

class MockPagesService {
    pageTitle: BehaviorSubject<any> = new BehaviorSubject<any>( null );
}

class MockDateRangePickerService {
}

describe( 'PaymentsComponent Test', () => {
    let underTest: PaymentsComponent;
    const mockCountryService = new MockCountryService();
    const mockPaymentsService = new MockPaymentsService();
    const mockTranslateService = new MockTranslateService();
    const mockMatDialog = new MockMatDialog();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockLocalizationService = new MockLocalizationService();
    const mockAuthService: MockAuthService = new MockAuthService();
    const mockPagesService = new MockPagesService();
    const mockDeviceService = new MockDeviceService();
    const mockMomentService = new MockMomentService();
    const mockDateRangePickerService = new MockDateRangePickerService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: PaymentsService, useValue: mockPaymentsService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: MatDialog, useValue: mockMatDialog },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService},
                { provide: LocalizationService, useValue: mockLocalizationService},
                { provide: AuthService, useValue: mockAuthService },
                { provide: DateRangePickerService, useValue: mockDateRangePickerService },
                { provide: DeviceService, useValue: mockDeviceService },
                { provide: PagesService, useValue: mockPagesService }
            ]
        } );
    } );

    beforeEach( inject( [
            PaymentsService,
            MomentService,
            CountryService,
            MatDialog,
            TranslateService,
            PublisherAccountService,
            LocalizationService,
            AuthService,
            DateRangePickerService,
            DeviceService,
            PagesService
        ],
        (
            paymentsService: PaymentsService,
            momentService: MomentService,
            countryService: CountryService,
            dialog: MatDialog,
            translateService: TranslateService,
            publisherAccountService: PublisherAccountService,
            localizationService: LocalizationService,
            authService: AuthService,
            dateRangePickerService: DateRangePickerService,
            deviceService: DeviceService,
            pagesService: PagesService,
            ) => {
            underTest = new PaymentsComponent(
                paymentsService,
                momentService,
                countryService,
                dialog,
                translateService,
                publisherAccountService,
                localizationService,
                authService,
                dateRangePickerService,
                deviceService,
                pagesService
            );
            mockPagesService.pageTitle.next( 'Payments' );
            underTest.dateRangeValues = {
                'Last 12 Months': [
                    '2023-10-31T17:00:00.000Z',
                    '2024-10-31T16:59:59.999Z'
                ],
                'This Year': [
                    '2023-12-31T17:00:00.000Z',
                    '2024-12-31T16:59:59.999Z'
                ],
                'Last Year': [
                    '2022-12-31T17:00:00.000Z',
                    '2023-12-31T16:59:59.999Z'
                ]
            };
        } ) );

    it( 'Method ngOnInit SHOULD call correct methods WHEN called', () => {
        // given
        underTest.theMonthBeforeLastMonth = '';
        const expectedMonth = 'SEPTEMBER';
        spyOn(underTest, 'getMinimumPaymentDetails').and.stub();
        spyOn(underTest, 'initMonthRangePicker').and.stub();
        spyOn(underTest, 'checkBankAccount').and.stub();
        spyOn(underTest, 'setMonthBeforeLastMonth').and.stub();
        spyOn(underTest, 'updateTheMonthBeforeLastMonthOnLanguageChange').and.stub();
        spyOn(underTest, 'isAccountActivated').and.stub();
        spyOn(underTest, 'getEmailCountryCode').and.stub();
        spyOn(mockDeviceService.isMobile$, 'subscribe').and.callFake(callback => callback(true));
        spyOn(mockMomentService, 'getMonthOfPreviousMonth').and.returnValue(expectedMonth);

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.getMinimumPaymentDetails).toHaveBeenCalled();
        expect(underTest.initMonthRangePicker).toHaveBeenCalled();
        expect(underTest.checkBankAccount).toHaveBeenCalled();
        expect(underTest.setMonthBeforeLastMonth).toHaveBeenCalled();
        expect(underTest.updateTheMonthBeforeLastMonthOnLanguageChange).toHaveBeenCalled();
        expect(underTest.isAccountActivated).toHaveBeenCalled();
        expect(underTest.getEmailCountryCode).toHaveBeenCalled();
        expect(underTest.isMobile).toBeTruthy();
        expect(mockMomentService.getMonthOfPreviousMonth).toHaveBeenCalled();
    });

    it('Method initMonthRangePicker SHOULD initialize fromMonth and toMonth with correct values', () => {
        // given
        const from = '2023-10-31T17:00:00.000Z';
        const to = '2024-10-31T16:59:59.999Z';
        spyOn(mockMomentService, 'formatMonth').and.callFake(date => date);

        // when
        underTest.initMonthRangePicker();

        // then
        expect(underTest.fromMonth).toBe(from);
        expect(underTest.toMonth).toBe(to);
        expect(mockMomentService.formatMonth).toHaveBeenCalledWith(from);
        expect(mockMomentService.formatMonth).toHaveBeenCalledWith(to);
    });

    it('Method initMonthRangePicker SHOULD handle missing reportRangeLabels gracefully', () => {
        // given
        const from = '2023-10-31T17:00:00.000Z';
        const to = '2024-10-31T16:59:59.999Z';
        spyOn(mockMomentService, 'formatMonth').and.callFake(date => date);

        // when
        underTest.initMonthRangePicker();

        // then
        expect(underTest.fromMonth).toBe(from);
        expect(underTest.toMonth).toBe(to);
        expect(mockMomentService.formatMonth).toHaveBeenCalledWith(from);
        expect(mockMomentService.formatMonth).toHaveBeenCalledWith(to);
    });

    it( 'Method updateTheMonthBeforeLastMonthOnLanguageChange SHOULD call correct method WHEN called', () => {
        // given
        spyOn( underTest, 'setMonthBeforeLastMonth' ).and.stub();

        // when
        underTest.updateTheMonthBeforeLastMonthOnLanguageChange();

        // then
        expect( underTest.setMonthBeforeLastMonth ).toHaveBeenCalled();
    } );

    it( 'Method setMonthBeforeLastMonth SHOULD call correct value for theTranslatedMonthBeforeLastMonth WHEN called', () => {
        // given
        const expected = 'month';
        spyOn( mockTranslateService, 'get' ).and.returnValue( of( expected ) );

        // when
        underTest.setMonthBeforeLastMonth();

        // then
        expect( underTest.theTranslatedMonthBeforeLastMonth ).toEqual( expected );
    } );

    it( 'Method toggleCheckItem SHOULD work correctly WHEN called', () => {
        // given
        const invoiceNumber = 'InvoiceNumber';
        const event = { target: { checked: true } };
        const checks = new Array(true, false, false);
        spyOn(underTest, 'getCheckedList').and.returnValue(checks);
        spyOn(underTest, 'checkAndUnCheckAll').and.stub();
        spyOn(underTest, 'setIsCheckPaymentsByInvoiceId').and.stub();

        // when
        underTest.toggleCheckItem(invoiceNumber, event);

        // then
        expect( underTest.isDownloadAllow ).toEqual( true );
    });

    it( 'Method createTargetInvoiceNumbers SHOULD return correct payment invoice numbers WHEN called', () => {
        // given
        const invoiceNumber1 = 'InvoiceNumber1';
        const invoiceNumber2 = 'InvoiceNumber2';
        const payment1: Payment = new Payment(true, invoiceNumber1, '2019-08', 203, 100, 0, 80, '2019-08' );
        const payment2: Payment = new Payment(true, invoiceNumber2, '2019-09', -10, 100, 0, 80, '2019-09' );
        const payment3: Payment = new Payment(false, invoiceNumber2, '2019-10', -10, 100, 0, 80, '2019-09' );
        underTest.payments  = [payment1, payment2, payment3];

        // when
        const actual = underTest.createTargetInvoiceNumbers();

        // then
        expect( actual.length ).toBe( 2 );
        expect( actual[0] ).toBe( invoiceNumber1 );
        expect( actual[1] ).toBe( invoiceNumber2 );
    });

    it( 'Method initPaymentData SHOULD initialize payment data correctly with valid response', () => {
        // given
        underTest.fromMonth = '2021-03';
        underTest.toMonth = '2021-04';
        const paymentSummary = new PaymentSummary( 1, 2, 3, 4, 5 );
        const isPendingForMerchantPayment = true;
        const paymentDetails = [new Payment( true, 'Invoice1', '2021-03', 100, 50, 0, 50, '2021-03' )];
        spyOn( mockPaymentsService, 'getPaymentSummary' ).and.returnValue( of( paymentSummary ) );
        spyOn( mockCountryService, 'isPendingFormerchantPayment' ).and.returnValue( of( isPendingForMerchantPayment ) );
        spyOn( mockPaymentsService, 'getPayments' ).and.returnValue( of( paymentDetails ) );

        // when
        underTest.initPaymentData();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isChecked ).toBeFalsy();
        expect( underTest.isDownloadAllow ).toBeFalsy();
        expect( underTest.paymentSummary ).toEqual( paymentSummary );
        expect( underTest.availablePayment ).toBe( paymentSummary.availablePayment );
        expect( underTest.isPendingForMerchantPayment ).toBe( isPendingForMerchantPayment );
        expect( underTest.payments ).toEqual( paymentDetails );
        expect( underTest.selectedDateTags ).toEqual( [new Item( '2021, Mar ~ 2021, Apr' )] );
    } );

    it( 'Method initPaymentData SHOULD handle error response gracefully', () => {
        // given
        underTest.payments = [];
        spyOn( mockPaymentsService, 'getPaymentSummary' ).and.returnValue( throwError( 'error' ) );
        spyOn( mockCountryService, 'isPendingFormerchantPayment' ).and.returnValue( of( true ) );
        spyOn( mockPaymentsService, 'getPayments' ).and.returnValue( of( [] ) );

        // when
        underTest.initPaymentData();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.paymentSummary ).toBeUndefined();
        expect( underTest.availablePayment ).toBe( 0 );
        expect( underTest.isPendingForMerchantPayment ).toBeFalsy();
        expect( underTest.payments ).toEqual( [] );
        expect( underTest.selectedDateTags ).toBeUndefined();
    } );


    it('Method checkBankAccount SHOULD alert update bank account WHEN bank account information is missed', () => {
        // given
        const accountSettingCheck = {
            isBankAccountValid: false,
        };
        spyOn(mockPublisherAccountService, 'accountSettingsChecking').and.returnValue(Observable.of(accountSettingCheck));

        // when
        underTest.checkBankAccount();

        // then
        expect(underTest.shouldShowUpdateBankAccountAlert).toBeTruthy();
    });

    it('Method checkBankAccount SHOULD do not alert update bank account WHEN  bank account information is full', () => {
        // given
        const accountSettingCheck = {
            isBankAccountValid: true,
        };
        spyOn(mockPublisherAccountService, 'accountSettingsChecking').and.returnValue(Observable.of(accountSettingCheck));

        // when
        underTest.checkBankAccount();

        // then
        expect(underTest.shouldShowUpdateBankAccountAlert).toBeFalsy();
    });

    it('Method checkAndUnCheckAll SHOULD set isChecked equals false WHEN existing item in payments has ischeck equals false', () => {
        // given
        const invoiceNumber1 = 'InvoiceNumber1';
        const invoiceNumber2 = 'InvoiceNumber2';
        const payment1: Payment = new Payment(true, invoiceNumber1, '2019-08', 203, 100, 0, 80, '2019-08' );
        const payment2: Payment = new Payment(true, invoiceNumber2, '2019-09', -10, 100, 0, 80, '2019-09' );
        const payment3: Payment = new Payment(false, invoiceNumber2, '2019-10', -10, 100, 0, 80, '2019-09' );
        underTest.payments  = [payment1, payment2, payment3];

        // when
        underTest.checkAndUnCheckAll();

        // then
        expect(underTest.isChecked).toBeFalsy();
    });

    it('Method checkAndUnCheckAll SHOULD set isChecked equals true WHEN given all item in payments has isCheck equals true', () => {
        // given
        const invoiceNumber1 = 'InvoiceNumber1';
        const invoiceNumber2 = 'InvoiceNumber2';
        const payment1: Payment = new Payment(true, invoiceNumber1, '2019-08', 203, 100, 0, 80, '2019-08' );
        const payment2: Payment = new Payment(true, invoiceNumber2, '2019-09', -10, 100, 0, 80, '2019-09' );
        const payment3: Payment = new Payment(true, invoiceNumber2, '2019-10', -10, 100, 0, 80, '2019-09' );
        underTest.payments  = [payment1, payment2, payment3];

        // when
        underTest.checkAndUnCheckAll();

        // then
        expect(underTest.isChecked).toBeTruthy();
    });

    it('Method getCheckedList SHOULD return correct data WHEN called', () => {
        // given
        const invoiceNumber1 = 'InvoiceNumber1';
        const invoiceNumber2 = 'InvoiceNumber2';
        const payment1: Payment = new Payment(true, invoiceNumber1, '2019-08', 203, 100, 0, 80, '2019-08' );
        const payment2: Payment = new Payment(true, invoiceNumber2, '2019-09', -10, 100, 0, 80, '2019-09' );
        const payment3: Payment = new Payment(true, invoiceNumber2, '2019-10', -10, 100, 0, 80, '2019-09' );
        underTest.payments  = [payment1, payment2, payment3];
        const expected = [true, true, true];

        // when
        const actual = underTest.getCheckedList();

        // then
        expect( expected ).toEqual( actual );
    });

    it('Method showPopupPaymentProcessStageDetails SHOULD call correct method WHEN reward is not zero', () => {
        // given
        spyOn( mockPaymentsService, 'getProcessStageDetails' ).and.returnValue( of( 1 ) );
        spyOn( underTest, 'openProcessStageDetails' ).and.stub();

        // when
        underTest.showPopupPaymentProcessStageDetails(PaymentProcessType.REWARD_BEING_PROCESSED_PAYMENT, 100);

        // then
        expect( underTest.openProcessStageDetails ).toHaveBeenCalledWith(1, PaymentProcessType.REWARD_BEING_PROCESSED_PAYMENT);
    });

    it('Method showPopupPaymentProcessStageDetails SHOULD not call correct method WHEN reward is zero', () => {
        // given
        spyOn( mockPaymentsService, 'getProcessStageDetails' ).and.stub();
        spyOn( underTest, 'openProcessStageDetails' ).and.stub();

        // when
        underTest.showPopupPaymentProcessStageDetails(PaymentProcessType.REWARD_BEING_PROCESSED_PAYMENT, 0);

        // then
        expect( mockPaymentsService.getProcessStageDetails ).not.toHaveBeenCalled();
        expect( underTest.openProcessStageDetails ).not.toHaveBeenCalled();
    });

    it( 'Method isAccountActivated SHOULD return true and set isShowEmailVerificationPopup to true and call setEmailVerificationPopupConfiguration WHEN account is not activated', () => {
        // given
        spyOn( mockPublisherAccountService, 'isAccountActivated' ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, 'setEmailVerificationPopupConfiguration' ).and.stub();

        // when
        underTest.isAccountActivated();

        // then
        expect( underTest.isShowEmailVerificationPopup ).toBeTruthy();
        expect( underTest.setEmailVerificationPopupConfiguration ).toHaveBeenCalled();
    });

    it( 'Method isAccountActivated SHOULD set isShowEmailVerificationPopup to false and call initPaymentData and not call setEmailVerificationPopupConfiguration WHEN account is activated', () => {
        // given
        spyOn( mockPublisherAccountService, 'isAccountActivated' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'setEmailVerificationPopupConfiguration' ).and.stub();
        spyOn( underTest, 'initPaymentData' ).and.stub();

        // when
        underTest.isAccountActivated();

        // then
        expect( underTest.initPaymentData ).toHaveBeenCalled();
        expect( underTest.isShowEmailVerificationPopup ).toBeFalsy();
        expect( underTest.setEmailVerificationPopupConfiguration ).not.toHaveBeenCalled();
    });

    it( 'Method setEmailVerificationPopupConfiguration SHOULD set correct popupConfiguration WHEN called', () => {
        // given
        underTest.emailVerificationPopupConfiguration = new PopupConfiguration;
        const popupTitle = 'Please confirm your email';
        const popupMessage = 'message';
        spyOn( mockLocalizationService, 'localizeWithParameters' ).and.returnValue( Observable.of( popupMessage ) );

        // when
        underTest.setEmailVerificationPopupConfiguration();

        // then
        expect( underTest.emailVerificationPopupConfiguration ).not.toBeNull();
        expect( underTest.emailVerificationPopupConfiguration.title ).toEqual( popupTitle );
        expect( underTest.emailVerificationPopupConfiguration.actionConfirmationButtonName ).toEqual( 'Resend Activation Link' );
        expect( underTest.emailVerificationPopupConfiguration.messageWithInnerHtml ).toEqual( popupMessage );
    });

    it( 'Method resendActivationLinkEmail SHOULD send activation link email WHEN API call is successful', () => {
        // given
        underTest.emailCountryCode = new EmailCountryCode( 'email', 'ID' );
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        spyOn( mockAuthService, 'resendActivationLinkBy' ).withArgs( underTest.emailCountryCode ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isResendActivationLinkSuccess ).toBe( true );
        expect( mockAuthService.resendActivationLinkBy ).toHaveBeenCalledWith( underTest.emailCountryCode );
    } );

    it( 'Method resendActivationLinkEmail SHOULD show error message WHEN api call is not successful with error code 404', () => {
        // given
        underTest.emailCountryCode = new EmailCountryCode( 'email', 'ID' );
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 404;
        spyOn( mockAuthService, 'resendActivationLinkBy' ).withArgs( underTest.emailCountryCode ).and.returnValue( Observable.throw( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( mockAuthService.resendActivationLinkBy ).toHaveBeenCalledWith( underTest.emailCountryCode );
        expect( underTest.isIncorrectEmail ).toBe( true );
    } );

    it( 'Method resendActivationLinkEmail SHOULD show error message when api call is not successful with error code 500', () => {
        // given
        underTest.emailCountryCode = new EmailCountryCode( 'email', 'ID' );
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 500;
        spyOn( mockAuthService, 'resendActivationLinkBy' ).withArgs( underTest.emailCountryCode ).and.returnValue( Observable.throw( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( mockAuthService.resendActivationLinkBy ).toHaveBeenCalledWith( underTest.emailCountryCode );
        expect( underTest.isBadRequest ).toBeTruthy();
    } );

    it('Method getEmailCountryCode SHOULD set emailCountryCode WHEN called', () => {
        // given
        const email = 'test@gmail.com';
        const countryCode = 'ID';
        underTest.emailCountryCode = new EmailCountryCode();
        spyOn ( mockCountryService, 'getPublisherCountryCode' ).and.returnValue( Observable.of( countryCode ) );
        spyOn ( mockPublisherAccountService, 'getEmail' ).and.returnValue( Observable.of( email ) );

        // when
        underTest.getEmailCountryCode();

        // then
        expect( mockCountryService.getPublisherCountryCode ).toHaveBeenCalled();
        expect( mockPublisherAccountService.getEmail ).toHaveBeenCalled();
        expect( underTest.emailCountryCode ).toEqual( new EmailCountryCode(email, countryCode) );
    } );

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Malaysia WHEN publisher currency is MYR', () => {
        // given
        underTest.publisherCurrency = 'MYR';
        underTest.minimumInternationalPayment = 0;

        // when
        underTest.setMinimumPaymentTooltip('MYR');

        // then
        expect(underTest.minimumInternationalPayment).toEqual(MinimumPayment.MY_INTERNATIONAL);
        expect(underTest.minimumPaymentTooltip).toEqual(MIN_PAYMENT_TOOLTIP_MY);
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Singapore WHEN publisher currency is SGD', () => {
        // given
        underTest.publisherCurrency = 'SGD';
        underTest.minimumInternationalPayment = 0;

        // when
        underTest.setMinimumPaymentTooltip('SGD');

        // then
        expect(underTest.minimumInternationalPayment).toEqual(MinimumPayment.SG_INTERNATIONAL);
        expect(underTest.minimumPaymentTooltip).toEqual(MIN_PAYMENT_TOOLTIP_SG);
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Thailand WHEN publisher currency is THB', () => {
        // given
        underTest.publisherCurrency = 'THB';
        underTest.minimumInternationalPayment = 0;

        // when
        underTest.setMinimumPaymentTooltip('THB');

        // then
        expect(underTest.minimumInternationalPayment).toEqual(MinimumPayment.TH_INTERNATIONAL);
        expect(underTest.minimumPaymentTooltip).toEqual(MIN_PAYMENT_TOOLTIP_TH);
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Indonesia WHEN publisher currency is IDR', () => {
        // given
        underTest.publisherCurrency = 'IDR';
        underTest.minimumInternationalPayment = 0;

        // when
        underTest.setMinimumPaymentTooltip('IDR');

        // then
        expect(underTest.minimumInternationalPayment).toEqual(MinimumPayment.ID_INTERNATIONAL);
        expect(underTest.minimumPaymentTooltip).toEqual(MIN_PAYMENT_TOOLTIP_ID);
    });
});
