import { TestBed, inject } from '@angular/core/testing';
import {
    ApiService,
    CountryService,
    DateRangePickerService,
    LocalizationService,
    LocalStorageService,
    MinimumPaymentDetails,
    MomentService,
    Payment,
    PaymentsComponent,
    PaymentsService,
    ThousandsSeparatorPipe,
    PaymentSummary,
    PaymentProcessSummary,
    CampaignReward,
    BankAccountService,
    BankAccount,
    Currency,
    PublisherAccountService,
    PopupConfiguration,
    Email,
    AuthService,
    MIN_PAYMENT_INTERNAL_VALUE_ID,
    MIN_PAYMENT_INTERNATIONAL_VALUE_ID,
    MIN_PAYMENT_INTERNAL_VALUE_TH,
    MIN_PAYMENT_INTERNATIONAL_VALUE_TH,
    MIN_PAYMENT_INTERNAL_VALUE_SG,
    MIN_PAYMENT_INTERNATIONAL_VALUE_SG,
    MIN_PAYMENT_INTERNAL_VALUE_MY, MIN_PAYMENT_INTERNATIONAL_VALUE_MY
} from '../../../app';
import { TranslateService } from '@ngx-translate/core';
import { Observable, of } from "rxjs"
import { MatDialog } from '@angular/material';
import { PaymentProcessType } from 'src/app/shared/models/payments/payment-process.model';
import { Router } from '@angular/router';
import { Response, ResponseOptions } from '@angular/http';

class MockCountryService {
    getMinimumPaymentDetails(): Observable<MinimumPaymentDetails> {
        return null;
    }

    isPendingFormerchantPayment(): Observable<boolean> {
        return null;
    }
}

class MockPaymentsService {
    downloadInvoice( targetMonths: string[] ): Observable<any> {
        return null;
    }

    getPayments( fromMonth: string, toMonth: string, invoiceNumber: string ): Observable<Payment[]> {
        return null;
    }

    getPaymentSummary(): Observable<PaymentSummary> {
        return null
    }

    getProcessStageDetails(type: PaymentProcessType): Observable<PaymentProcessSummary> {
        return null;
    }
};

class MockApiService {
};

class MockTranslateService {
    onLangChange = Observable.of( "" );

    get(): Observable<string> {
        return of( "" );
    }
};

class MockLocalStorageService {
}

class MockBankAccountService {
    getBankAccount(): Observable<BankAccount>{
        return null;
    }
}

class MockMatDialog {
}

class MockPublisherAccountService {
    isAccountActivated(): Observable<boolean> {
        return Observable.of( false );
    }

    getEmail(): Observable<String> {
        return Observable.of( "" );
    }
}

class MockLocalizationService {
    localizeWithParameters(localizationString: string, parameters = {} ): Observable<string> {
        return Observable.of( "" );
    }
};

class MockRouter {
    
}

class MockAuthService {
    resendActivationLinkByEmail( email:Email ) : Observable<number> {
        return Observable.of( null );
    }
};
describe( 'PaymentsComponent Test', () => {
    let underTest: PaymentsComponent;
    const mockCountryService = new MockCountryService();
    const mockPaymentsService = new MockPaymentsService();
    const mockApiService = new MockApiService();
    const mockTranslateService = new MockTranslateService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockBankAccountService = new MockBankAccountService();
    const mockMatDialog = new MockMatDialog();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockLocalizationService = new MockLocalizationService();
    const mockAuthService: MockAuthService = new MockAuthService();
    const mockRouter = new MockRouter();

    const fromMonth: string = '2021-03';
    const toMonth: string = '2021-04';
    const invoiceNumber: string = 'testInvoiceNumber';
    const currency = 'USD';
    const minimumAmount: string = '111';

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                DateRangePickerService,
                LocalizationService,
                MomentService,
                ThousandsSeparatorPipe,
                { provide: PaymentsService, useValue: mockPaymentsService },
                { provide: ApiService, useValue: mockApiService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: BankAccountService, useValue: mockBankAccountService },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: MatDialog, useValue: mockMatDialog},
                { provide: PublisherAccountService, useValue: mockPublisherAccountService},
                { provide: LocalizationService, useValue: mockLocalizationService},
                { provide: AuthService, useValue: mockAuthService },
                { provide: Router, useValue: mockRouter }
            ]
        } );
    } );

    beforeEach( inject( [
        PaymentsService,
        MomentService,
        DateRangePickerService,
        LocalizationService,
        CountryService,
        BankAccountService,
        MatDialog,
        TranslateService,
        PublisherAccountService,
        AuthService],
        (
            paymentsService: PaymentsService,
            momentService: MomentService,
            dateRangePickerService: DateRangePickerService,
            localizationService: LocalizationService,
            countryService: CountryService,
            bankAccountService: BankAccountService,
            dialog: MatDialog,
            translateService: TranslateService,
            publisherAccountService: PublisherAccountService,
            authService: AuthService) => {
            underTest = new PaymentsComponent(
                paymentsService,
                momentService,
                dateRangePickerService,
                countryService,
                bankAccountService,
                dialog,
                translateService,
                publisherAccountService,
                localizationService,
                authService);
        } ) );

    it( 'Method ngOnInit SHOULD call correct methods WHEN called', () => {
        // given
        spyOn( underTest, 'initMonthRangePicker' ).and.stub();
        spyOn( underTest, 'getMinimumPaymentDetails' ).and.stub();
        spyOn( underTest, 'checkBankAccount').and.stub();
        spyOn(underTest, 'updateTheMonthBeforeLastMonthOnLanguageChange').and.stub();
        spyOn(underTest, 'setMonthBeforeLastMonth').and.stub();
        spyOn(underTest, 'isAccountActivated').and.stub();
        spyOn(underTest, 'setEmail').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initMonthRangePicker ).toHaveBeenCalled();
        expect( underTest.getMinimumPaymentDetails ).toHaveBeenCalled();
        expect( underTest.checkBankAccount ).toHaveBeenCalled();
        expect(underTest.setMonthBeforeLastMonth).toHaveBeenCalled();
        expect(underTest.updateTheMonthBeforeLastMonthOnLanguageChange).toHaveBeenCalled();
        expect( underTest.isAccountActivated ).toHaveBeenCalled();
        expect( underTest.setEmail ).toHaveBeenCalled();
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
        const expected: string = "month";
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
        const payment1: Payment = new Payment(true, invoiceNumber1,'2019-08', 203, 100, 0, 80, '2019-08' );
        const payment2: Payment = new Payment(true, invoiceNumber2,'2019-09', -10, 100, 0, 80, '2019-09' );
        const payment3: Payment = new Payment(false, invoiceNumber2,'2019-10', -10, 100, 0, 80, '2019-09' );
        underTest.payments  = [payment1, payment2, payment3];

        // when
        let actual = underTest.createTargetInvoiceNumbers();

        // then
        expect( actual.length ).toBe( 2 );
        expect( actual[0] ).toBe( invoiceNumber1 );
        expect( actual[1] ).toBe( invoiceNumber2 );
    });

    it('Method initPaymentData SHOULD set correct data WHEN called', () => {
        // given
        underTest.fromMonth = '2019-01';
        underTest.toMonth = '2019-02';
        underTest.invoiceNumber = '123';
        underTest.paymentSummary = new PaymentSummary(0, 0, 0, 0, 0);
        const expectedPaymentSummary = new PaymentSummary(1, 2, 3, 4, 5);
        spyOn(mockPaymentsService, 'getPaymentSummary').and.returnValue(Observable.of(expectedPaymentSummary));
        spyOn(mockCountryService, 'isPendingFormerchantPayment').and.returnValue(Observable.of(true));
        spyOn(mockPaymentsService, 'getPayments').and.returnValue(Observable.of([]));

        // when
        underTest.initPaymentData();

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.isChecked).toBeFalsy();
        expect(underTest.isDownloadAllow).toBeFalsy();
        expect(underTest.paymentSummary).toEqual(expectedPaymentSummary);
        expect(mockCountryService.isPendingFormerchantPayment).toHaveBeenCalled();
        expect(mockPaymentsService.getPayments).toHaveBeenCalledWith(underTest.fromMonth, underTest.toMonth, underTest.invoiceNumber);
    });


    it('Method checkBankAccount SHOULD alert update bank account WHEN bank account information is missed', () => {
        // given
        const bankAccount = new BankAccount();
        spyOn(mockBankAccountService, 'getBankAccount').and.returnValue(Observable.of(bankAccount));

        // when
        underTest.checkBankAccount();

        // then
        expect(underTest.shouldShowUpdateBankAccountAlert).toBeTruthy();
    });

    it('Method checkBankAccount SHOULD alert update bank account WHEN get bank account occurred error', () => {
        // given
        spyOn(mockBankAccountService, 'getBankAccount').and.returnValue(Observable.throwError(""));

        // when
        underTest.checkBankAccount();

        // then
        expect(underTest.shouldShowUpdateBankAccountAlert).toBeTruthy();
    });

    it('Method checkBankAccount SHOULD do not alert update bank account WHEN  bank account information is full', () => {
        // given
        const bankAccount: BankAccount = new BankAccount();
        bankAccount.accountType = "CURRENT";
        const currency = new Currency("code1", "name1");
        bankAccount.currency = currency;
        bankAccount.bankId = 1;
        bankAccount.accountNumber = '345432536';
        bankAccount.address = 'A';
        bankAccount.bankName = "BII";
        bankAccount.branchName = "cipulir";
        bankAccount.accountType = "SAVING";
        bankAccount.accountHolderName = "iqbal mukmin";
        bankAccount.accountNumber = "47605962945";
        bankAccount.zipCode = "70000";
        spyOn(mockBankAccountService, 'getBankAccount').and.returnValue(Observable.of(bankAccount));

        // when
        underTest.checkBankAccount();

        // then
        expect(underTest.shouldShowUpdateBankAccountAlert).toBeFalsy();
    });

    it('Method checkBankAccount SHOULD alert update bank account WHEN  one of the bank account information is missed', () => {
        // given
        const bankAccount: BankAccount = new BankAccount();
        bankAccount.accountType = "CURRENT";
        const currency = new Currency("code1", "name1");
        bankAccount.currency = currency;
        bankAccount.bankId = 1;
        bankAccount.accountNumber = '345432536';
        bankAccount.address = 'A';
        bankAccount.bankName = "BII";
        bankAccount.branchName = "cipulir";
        bankAccount.accountType = "SAVING";
        bankAccount.accountHolderName = "iqbal mukmin";
        bankAccount.accountNumber = "47605962945";
        spyOn(mockBankAccountService, 'getBankAccount').and.returnValue(Observable.of(bankAccount));

        // when
        underTest.checkBankAccount();

        // then
        expect(underTest.shouldShowUpdateBankAccountAlert).toBeTruthy();
    });

    it('Method checkAndUnCheckAll SHOULD set isChecked equals false WHEN existing item in payments has ischeck equals false', () => {
        // given
        const invoiceNumber1 = 'InvoiceNumber1';
        const invoiceNumber2 = 'InvoiceNumber2';
        const payment1: Payment = new Payment(true, invoiceNumber1,'2019-08', 203, 100, 0, 80, '2019-08' );
        const payment2: Payment = new Payment(true, invoiceNumber2,'2019-09', -10, 100, 0, 80, '2019-09' );
        const payment3: Payment = new Payment(false, invoiceNumber2,'2019-10', -10, 100, 0, 80, '2019-09' );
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
        const payment1: Payment = new Payment(true, invoiceNumber1,'2019-08', 203, 100, 0, 80, '2019-08' );
        const payment2: Payment = new Payment(true, invoiceNumber2,'2019-09', -10, 100, 0, 80, '2019-09' );
        const payment3: Payment = new Payment(true, invoiceNumber2,'2019-10', -10, 100, 0, 80, '2019-09' );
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
        const payment1: Payment = new Payment(true, invoiceNumber1,'2019-08', 203, 100, 0, 80, '2019-08' );
        const payment2: Payment = new Payment(true, invoiceNumber2,'2019-09', -10, 100, 0, 80, '2019-09' );
        const payment3: Payment = new Payment(true, invoiceNumber2,'2019-10', -10, 100, 0, 80, '2019-09' );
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

    it( "Method isAccountActivated SHOULD return true and set isShowEmailVerificationPopup to true and call setEmailVerificationPopupConfiguration WHEN account is not activated", () => {
        // given
        spyOn( mockPublisherAccountService, "isAccountActivated" ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, "setEmailVerificationPopupConfiguration" ).and.stub();

        // when
        underTest.isAccountActivated();

        // then
        expect( underTest.isShowEmailVerificationPopup ).toBeTruthy();
        expect( underTest.setEmailVerificationPopupConfiguration ).toHaveBeenCalled();
    });

    it( "Method isAccountActivated SHOULD set isShowEmailVerificationPopup to false and call initPaymentData and not call setEmailVerificationPopupConfiguration WHEN account is activated", () => {
        // given
        spyOn( mockPublisherAccountService, "isAccountActivated" ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, "setEmailVerificationPopupConfiguration" ).and.stub();
        spyOn( underTest, "initPaymentData" ).and.stub();

        // when
        underTest.isAccountActivated();

        // then
        expect( underTest.initPaymentData ).toHaveBeenCalled();
        expect( underTest.isShowEmailVerificationPopup ).toBeFalsy();
        expect( underTest.setEmailVerificationPopupConfiguration ).not.toHaveBeenCalled();
    });

    it( "Method setEmailVerificationPopupConfiguration SHOULD set correct popupConfiguration WHEN called", () => {
        // given
        underTest.emailVerificationPopupConfiguration = new PopupConfiguration;
        const popupTitle = "Please confirm your email";
        const popupMessage = "message";
        spyOn( mockLocalizationService, "localizeWithParameters" ).and.returnValue( Observable.of( popupMessage ) );

        // when
        underTest.setEmailVerificationPopupConfiguration();

        // then
        expect( underTest.emailVerificationPopupConfiguration ).not.toBeNull();
        expect( underTest.emailVerificationPopupConfiguration.title ).toEqual( popupTitle );
        expect( underTest.emailVerificationPopupConfiguration.actionConfirmationButtonName ).toEqual( "Resend Activation Link" );
        expect( underTest.emailVerificationPopupConfiguration.messageWithInnerHtml ).toEqual( popupMessage );
    });

    it( 'Method resendActivationLinkEmail SHOULD send activation link email WHEN API call is successful', () => {
        // given
        const email = new Email();
        email.email = "email";
        underTest.email = email;
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 200;
        spyOn( mockAuthService, 'resendActivationLinkByEmail' ).withArgs( email ).and.returnValue( Observable.of( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isResendActivationLinkSuccess ).toBe( true );
        expect( mockAuthService.resendActivationLinkByEmail ).toHaveBeenCalledWith( email );
    } );

    it( 'Method resendActivationLinkEmail SHOULD show error message WHEN api call is not successful with error code 404', () => {
        // given
        const email = new Email();
        email.email = "email";
        underTest.email = email;
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 404;
        spyOn( mockAuthService, 'resendActivationLinkByEmail' ).withArgs( email ).and.returnValue( Observable.throw( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( mockAuthService.resendActivationLinkByEmail ).toHaveBeenCalledWith( email );
        expect( underTest.isIncorrectEmail ).toBe( true );
    } );

    it( 'Method resendActivationLinkEmail SHOULD show error message when api call is not successful with error code 500', () => {
        // given
        const email = new Email();
        email.email = "email";
        underTest.email = email;
        const responseMock: Response = new Response( new ResponseOptions() );
        responseMock.status = 500;
        spyOn( mockAuthService, 'resendActivationLinkByEmail' ).withArgs( email ).and.returnValue( Observable.throw( responseMock ) );

        // when
        underTest.resendActivationLinkEmail();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( mockAuthService.resendActivationLinkByEmail ).toHaveBeenCalledWith( email );
        expect( underTest.isBadRequest ).toBe( true );
    } );

    it( 'Method setMail SHOULD set correct email WHEN API call is successful', () => {
        // given
        const email = 'email';
        spyOn( mockPublisherAccountService, 'getEmail' ).and.returnValue( Observable.of( email ) );

        // when
        underTest.setEmail();

        // then
        expect( underTest.email.email ).toEqual( email );
        expect( mockPublisherAccountService.getEmail ).toHaveBeenCalled();
    } );

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Malaysia (MY) WHEN publisher currency is MYR', () => {
        // given
        underTest.publisherCurrency = 'MYR';
        underTest.minInternal = '';
        underTest.minInternational = '';

        // when
        underTest.setMinimumPaymentTooltip('MYR');

        // then
        expect(underTest.minInternal).toEqual(MIN_PAYMENT_INTERNAL_VALUE_MY);
        expect(underTest.minInternational).toEqual(MIN_PAYMENT_INTERNATIONAL_VALUE_MY);
        expect(underTest.countryName).toEqual('Malaysia');
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Singapore (SG) WHEN publisher currency is SGD', () => {
        // given
        underTest.publisherCurrency = 'SGD';
        underTest.minInternal = '';
        underTest.minInternational = '';

        // when
        underTest.setMinimumPaymentTooltip('SGD');

        // then
        expect(underTest.minInternal).toEqual(MIN_PAYMENT_INTERNAL_VALUE_SG);
        expect(underTest.minInternational).toEqual(MIN_PAYMENT_INTERNATIONAL_VALUE_SG);
        expect(underTest.countryName).toEqual('Singapore');
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Thailand (TH) WHEN publisher currency is THB', () => {
        // given
        underTest.publisherCurrency = 'THB';
        underTest.minInternal = '';
        underTest.minInternational = '';

        // when
        underTest.setMinimumPaymentTooltip('THB');

        // then
        expect(underTest.minInternal).toEqual(MIN_PAYMENT_INTERNAL_VALUE_TH);
        expect(underTest.minInternational).toEqual(MIN_PAYMENT_INTERNATIONAL_VALUE_TH);
        expect(underTest.countryName).toEqual('Thailand');
    });

    it('Method setMinimumPaymentTooltip SHOULD set minimum payment values for Indonesia (ID) WHEN publisher currency is IDR', () => {
        // given
        underTest.publisherCurrency = 'IDR';
        underTest.minInternal = '';
        underTest.minInternational = '';

        // when
        underTest.setMinimumPaymentTooltip('IDR');

        // then
        expect(underTest.minInternal).toEqual(MIN_PAYMENT_INTERNAL_VALUE_ID);
        expect(underTest.minInternational).toEqual(MIN_PAYMENT_INTERNATIONAL_VALUE_ID);
        expect(underTest.countryName).toEqual('Indonesia');
    });
});