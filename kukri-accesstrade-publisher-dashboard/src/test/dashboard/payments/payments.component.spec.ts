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
} from '../../../app';
import { TranslateService } from '@ngx-translate/core';
import { Observable, of, throwError } from "rxjs"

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
};

class MockApiService {
};

class MockTranslateService {
};

class MockLocalStorageService {
}

describe( 'PaymentsComponent Test', () => {
    let underTest: PaymentsComponent;
    const mockCountryService = new MockCountryService();
    const mockPaymentsService = new MockPaymentsService();
    const mockApiService = new MockApiService();
    const mockTranslateService = new MockTranslateService();
    const mockLocalStorageService = new MockLocalStorageService();

    const fromMonth: string = '2021-03';
    const toMonth: string = '2021-04';
    const invoiceNumber: string = 'testInvoiceNumber';
    const currency = 'USD';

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
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: LocalStorageService, useValue: mockLocalStorageService }
            ]
        } );
    } );

    beforeEach( inject( [
        CountryService,
        DateRangePickerService,
        LocalizationService,
        MomentService,
        PaymentsService,
        ThousandsSeparatorPipe],
        ( countryService: CountryService,
            dateRangePickerService: DateRangePickerService,
            localizationService: LocalizationService,
            momentService: MomentService,
            paymentsService: PaymentsService,
            thousandsSeparatorPipe: ThousandsSeparatorPipe) => {
            underTest = new PaymentsComponent(
                paymentsService,
                momentService,
                dateRangePickerService,
                countryService );
        } ) );

    it( 'Method ngOnInit SHOULD call correct methods WHEN called', () => {
        // given
        spyOn( underTest, 'initMonthRangePicker' ).and.stub();
        spyOn( underTest, 'searchPayments' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initMonthRangePicker ).toHaveBeenCalled();
        expect( underTest.searchPayments ).toHaveBeenCalled();
    });

    it( 'Method getMinimumPaymentDetails SHOULD set correct currency and minimum account WHEN called', () => {
        // given
        const minimumPaymentDetails: MinimumPaymentDetails = new MinimumPaymentDetails();
        const currency: string = 'SGD';
        const minimumAmount: string = '111';
        minimumPaymentDetails.currency = currency;
        minimumPaymentDetails.minimumAmount = minimumAmount;
        spyOn( mockCountryService, 'getMinimumPaymentDetails' ).and.returnValue( Observable.of( minimumPaymentDetails ) );

        // when
        underTest.getMinimumPaymentDetails();

        // then
        expect( underTest.publisherCurrency ).toBe( currency );
        expect( underTest.paymentMinimumAmount ).toBe( minimumAmount );
    });

    it( 'Method searchPayments SHOULD set payments WHEN payments is found', () => {
        // given
        underTest.fromMonth = fromMonth;
        underTest.toMonth = toMonth;
        underTest.invoiceNumber = invoiceNumber;
        underTest.publisherCurrency = currency;
        const payments : Payment[] = [];
        spyOn( underTest, 'getMinimumPaymentDetails' ).and.stub();
        spyOn( mockPaymentsService, 'getPayments' ).and.returnValue( Observable.of( payments ) );
        spyOn( underTest, 'setPaymentFlags' ).and.stub();

        // when
        underTest.searchPayments();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( false );
        expect( underTest.payments ).toBe( payments );
        expect( underTest.checkOptions ).toEqual( {} );
        expect( underTest.isDownloadAllow ).toBe( false );
        expect( underTest.getMinimumPaymentDetails ).toHaveBeenCalled();
        expect( mockPaymentsService.getPayments ).toHaveBeenCalledWith( fromMonth, toMonth, invoiceNumber, currency );
        expect( underTest.setPaymentFlags ).toHaveBeenCalledWith( payments );
    });

    it( 'Method searchPayments SHOULD not set payments WHEN occurred error', () => {
        // given
        underTest.fromMonth = fromMonth;
        underTest.toMonth = toMonth;
        underTest.invoiceNumber = invoiceNumber;
        spyOn( underTest, 'getMinimumPaymentDetails' ).and.stub();
        spyOn( mockPaymentsService, 'getPayments' ).and.returnValue( throwError( new Error() ) );

        // when
        underTest.searchPayments();

        // then
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.getMinimumPaymentDetails ).toHaveBeenCalled();
    });

    it( 'Method toggleCheckItem SHOULD set true to isDownloadAllow and payment month to check options WHEN target checked is true', () => {
        // given
        const targetMonth = '2019-11';
        const event = { target: { checked: true } };
        const expectedCheckOptions = { '2019-11': true };

        // when
        underTest.toggleCheckItem(targetMonth, event);

        // then
        expect( underTest.checkOptions ).toEqual( expectedCheckOptions );
        expect( underTest.isDownloadAllow ).toEqual( true );
    });

    it( 'Method toggleCheckItem SHOULD set true to isDownloadAllow WHEN target checked is false and check options include payment month', () => {
        // given
        const targetMonth = '2019-11';
        const event = { target: { checked: false } };
        underTest.checkOptions = { '2019-09': true };
        underTest.payments = [ new Payment( '2019-08', -10, -10, 100, 100, 0, 80, 'PAID', '2019-09', true, true, 'InvoiceNumber' ) ];

        // when
        underTest.toggleCheckItem(targetMonth, event);

        // then
        expect( underTest.isDownloadAllow ).toEqual( true );
    });

    it( 'Method toggleCheckItem SHOULD set false to isDownloadAllow WHEN target checked is false and check options do not include payment month', () => {
        // given
        const targetMonth = '2019-11';
        const event = { target: { checked: false } };
        underTest.checkOptions = { '2019-10': true };
        underTest.payments = [ new Payment( '2019-08', -10, -10, 100, 100, 0, 80, 'PAID', '2019-09', true, true, 'InvoiceNumber' ) ];

        // when
        underTest.toggleCheckItem(targetMonth, event);

        // then
        expect( underTest.isDownloadAllow ).toEqual( false );
    });

    it( 'Method toggleCheckItem SHOULD set true to isDownloadAllow WHEN target checked is true', () => {
        // given
        const targetMonth = '2019-11';
        const event = { target: { checked: true } };
        const expectedCheckOptions = { '2019-11': true };

        // when
        underTest.toggleCheckItem(targetMonth, event);

        // then
        expect( underTest.checkOptions ).toEqual( expectedCheckOptions );
        expect( underTest.isDownloadAllow ).toEqual( true );
    });

    it( 'Method createTargetInvoiceNumbers SHOULD return correct payment invoice numbers WHEN called', () => {
        // given
        const invoiceNumber1 = 'InvoiceNumber1';
        const invoiceNumber2 = 'InvoiceNumber2';
        const payment1: Payment = new Payment( '2019-08', -10, -10, 100, 100, 0, 80, 'PAID', '2019-08', true, true, invoiceNumber1 ); 
        const payment2: Payment = new Payment( '2019-09', -10, -10, 100, 100, 0, 80, 'PAID', '2019-09', true, true, invoiceNumber2 );
        const payment3: Payment = new Payment( '2019-10', -10, -10, 100, 100, 0, 80, 'PAID', '2019-09', true, true, invoiceNumber2 );
        underTest.payments  = [payment1, payment2, payment3];

        // when
        let actual = underTest.createTargetInvoiceNumbers();

        // then
        expect( actual.length ).toBe( 2 );
        expect( actual[0] ).toBe( invoiceNumber1 );
        expect( actual[1] ).toBe( invoiceNumber2 );
    });

    it( 'Method download SHOULD not set error message WHEN downloading Invoice is success', () => {
        // given
        const targetInvoiceNumbers = ['InvoiceNumber1', 'InvoiceNumber1'];
        spyOn( underTest, 'createTargetInvoiceNumbers' ).and.returnValue( targetInvoiceNumbers );
        spyOn( mockPaymentsService, 'downloadInvoice' ).and.returnValue( Observable.of( 'downloadFile' ) );

        // when
        underTest.download();

        // then
        expect( underTest.errorMessage ).toEqual( '' );
        expect( underTest.isLoading ).toEqual( false );
    });

    it( 'Method download SHOULD set error message WHEN downloading Invoice is failed', () => {
        // given
        const targetInvoiceNumbers = [ 'InvoiceNumber1', 'InvoiceNumber1' ];
        spyOn( underTest, 'createTargetInvoiceNumbers' ).and.returnValue( targetInvoiceNumbers );
        spyOn( mockPaymentsService, 'downloadInvoice' ).and.returnValue( Observable.throw( 'error' ) );

        // when
        underTest.download();

        // then
        expect( underTest.errorMessage ).toEqual( 'Failed to download invoice' );
        expect( underTest.isLoading ).toEqual( false );
    });
});