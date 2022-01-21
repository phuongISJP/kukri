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
    CampaignConversionsPending,
    CampaignReward,
    BankAccountService,
    BankAccount,
    Currency
} from '../../../app';
import { TranslateService } from '@ngx-translate/core';
import { Observable, of, throwError } from "rxjs"
import { MatDialog } from '@angular/material';
import { MonthlyClosureService } from "../../../app/shared/services/common/monthly-closure.service";

class MockCountryService {
    getMinimumPaymentDetails(): Observable<MinimumPaymentDetails> {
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

    getCampaignConversionsPending(): Observable<CampaignConversionsPending> {
        return null;
    }
};

class MockApiService {
};

class MockTranslateService {
};

class MockLocalStorageService {
}
class MockBankAccountService {
    getBankAccount(): Observable<BankAccount>{
        return null;
    }
}
class MockMonthlyClosureService {
    findTheMonthBeforeClosedMonth(): Observable<string>{
        return null;
    }
}

class MockMatDialog {
    findTheMonthBeforeClosedMonth(): Observable<string>{
        return null;
    }
}

describe( 'PaymentsComponent Test', () => {
    let underTest: PaymentsComponent;
    const mockCountryService = new MockCountryService();
    const mockPaymentsService = new MockPaymentsService();
    const mockApiService = new MockApiService();
    const mockTranslateService = new MockTranslateService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockBankAccountService = new MockBankAccountService();
    const mockMonthlyClosureService = new MockMonthlyClosureService();
    const mockMatDialog = new MockMatDialog();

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
                { provide: MonthlyClosureService, useValue: mockMonthlyClosureService },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: MatDialog, useValue: mockMatDialog }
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
        MonthlyClosureService,
        TranslateService
        ],
        (
            paymentsService: PaymentsService,
            momentService: MomentService,
            dateRangePickerService: DateRangePickerService,
            localizationService: LocalizationService,
            countryService: CountryService,
            bankAccountService: BankAccountService,
            dialog: MatDialog,
            monthlyClosureService: MonthlyClosureService,
            translateService: TranslateService) => {
            underTest = new PaymentsComponent(
                paymentsService,
                momentService,
                dateRangePickerService,
                countryService,
                bankAccountService,
                dialog,
                monthlyClosureService,
                translateService);
        } ) );

    it( 'Method ngOnInit SHOULD call correct methods WHEN called', () => {
        // given
        spyOn( underTest, 'initMonthRangePicker' ).and.stub();
        spyOn( underTest, 'getMinimumPaymentDetails' ).and.stub();
        spyOn( underTest, 'searchPayments' ).and.stub();
        spyOn( underTest, 'initPaymentData').and.stub();
        spyOn( underTest, 'checkBankAccount').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initMonthRangePicker ).toHaveBeenCalled();
        expect( underTest.getMinimumPaymentDetails ).toHaveBeenCalled();
        expect( underTest.searchPayments ).toHaveBeenCalled();
        expect( underTest.initPaymentData ).toHaveBeenCalled();
        expect( underTest.checkBankAccount ).toHaveBeenCalled();
    });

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
        const paymentSummary = new PaymentSummary(100, 100, 200, 300, 400, 500, 600, 700, 800);
        spyOn(mockPaymentsService, 'getPaymentSummary').and.returnValue(Observable.of(paymentSummary));
        const campaignConversionsPending = new CampaignConversionsPending(100, [new CampaignReward("test1", 40)]);
        spyOn(mockPaymentsService, 'getCampaignConversionsPending').and.returnValue(Observable.of(campaignConversionsPending));
        const expectedMonth = 'MAY';
        spyOn(mockMonthlyClosureService, 'findTheMonthBeforeClosedMonth').and.returnValue(Observable.of(expectedMonth));
        spyOn(underTest, 'updateTheMonthBeforeCloseMonthOnLanguageChange').and.stub();
        spyOn(underTest, 'setMonthBeforeClosedMonth').and.stub();

        // when
        underTest.initPaymentData();

        // then
        expect(underTest.paymentSummary).toBe(paymentSummary);
        expect(underTest.campaignConversionsPending).toBe(campaignConversionsPending);
        expect(underTest.availablePayment).toBe(paymentSummary.availablePayment);
        expect(underTest.updateTheMonthBeforeCloseMonthOnLanguageChange).toHaveBeenCalledWith(expectedMonth);
        expect(underTest.setMonthBeforeClosedMonth).toHaveBeenCalledWith(expectedMonth);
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
});