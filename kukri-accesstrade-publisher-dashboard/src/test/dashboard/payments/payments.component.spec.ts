import { TestBed, inject } from '@angular/core/testing';
import {
    ApiService,
    CountryService,
    DateRangePickerService,
    LocalizationService,
    LocalStorageService,
    MomentService,
    Payment,
    PaymentsComponent,
    PaymentsService,
    ThousandsSeparatorPipe,
} from '../../../app';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs/Observable';

class MockPaymentsService {
    downloadInvoice( targetMonths: string[] ): Observable<any> {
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
    const mockPaymentsService = new MockPaymentsService();
    const mockApiService = new MockApiService();
    const mockTranslateService = new MockTranslateService();
    const mockLocalStorageService = new MockLocalStorageService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [ CountryService,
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

    it( 'Method toggleCheckItem SHOULD set true to isDownloadAllow and invoice number to check options WHEN target checked is true', () => {
        // given
        const invoiceNumber = 'InvoiceNumber';
        const event = { target: { checked: true } };
        const expectedCheckOptions = { 'InvoiceNumber': true };

        // when
        underTest.toggleCheckItem(invoiceNumber, event);

        // then
        expect( underTest.checkOptions ).toEqual( expectedCheckOptions );
        expect( underTest.isDownloadAllow ).toEqual( true );
    });

    it( 'Method toggleCheckItem SHOULD set true to isDownloadAllow WHEN target checked is false and check options include invoice number', () => {
        // given
        const invoiceNumber = 'InvoiceNumber1';
        const event = { target: { checked: false } };
        underTest.checkOptions = { 'InvoiceNumber': true };
        underTest.payments = [new Payment('2019-08', -10, -10, 100, 100, 0, 80, 'PAID', '2019-09', true, true, 'InvoiceNumber')];

        // when
        underTest.toggleCheckItem(invoiceNumber, event);

        // then
        expect( underTest.isDownloadAllow ).toEqual( true );
    });

    it( 'Method toggleCheckItem SHOULD set false to isDownloadAllow WHEN target checked is false and check options do not include invoice number', () => {
        // given
        const invoiceNumber = 'InvoiceNumber1';
        const event = { target: { checked: false } };
        underTest.checkOptions = { 'InvoiceNumber2': true };
        underTest.payments = [new Payment('2019-08', -10, -10, 100, 100, 0, 80, 'PAID', '2019-09', true, true, 'InvoiceNumber')];

        // when
        underTest.toggleCheckItem(invoiceNumber, event);

        // then
        expect( underTest.isDownloadAllow ).toEqual( false );
    });

    it( 'Method toggleCheckItem SHOULD set true to isDownloadAllow WHEN target checked is true', () => {
        // given
        const invoiceNumber = 'InvoiceNumber';
        const event = { target: { checked: true } };
        const expectedCheckOptions = { 'InvoiceNumber': true };

        // when
        underTest.toggleCheckItem(invoiceNumber, event);

        // then
        expect( underTest.checkOptions ).toEqual( expectedCheckOptions );
        expect( underTest.isDownloadAllow ).toEqual( true );
    });

    it( 'Method createTargetInvoiceNumbers SHOULD return correct payment invoice numbers WHEN called', () => {
        // given
        const invoiceNumber1 = 'InvoiceNumber1';
        const invoiceNumber2 = 'InvoiceNumber2';
        const payment1: Payment = new Payment('2019-08', -10, -10, 100, 100, 0, 80, 'PAID', '2019-08', true, true, invoiceNumber1); 
        const payment2: Payment = new Payment('2019-09', -10, -10, 100, 100, 0, 80, 'PAID', '2019-09', true, true, invoiceNumber2);
        const payment3: Payment = new Payment('2019-10', -10, -10, 100, 100, 0, 80, 'PAID', '2019-09', true, true, invoiceNumber2);
        underTest.payments  = [payment1, payment2, payment3];
        underTest.checkOptions = { 'InvoiceNumber1': true, 'InvoiceNumber2': true };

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