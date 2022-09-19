import { TestBed, inject } from '@angular/core/testing';
import {
    PaymentReportComponent,
    ReportService,
    MomentService,
    CountryService,
    Payment
} from '../../../../app';
import { Observable } from 'rxjs';

class MockMomentService {
    getYear(): number {
        return 0;
    }
    getMoment(): string {
        return '';
    }
    getMonthsOfSelectedYear(): string[] {
        return [];
    }
};

class MockReportService {
    getPayments(...params : any): Observable<any> { return null }
};

class MockCountryService {
    getCountryCode(): string { return null; }
};

describe( 'PaymentReportComponent', () => {
    let underTest: PaymentReportComponent;
    const mockReportService = new MockReportService();
    const mockMomentService = new MockMomentService();
    const mockCountryService = new MockCountryService();
    beforeEach(() => {

        TestBed.configureTestingModule( {
            providers: [
                { provide: MomentService, useValue: mockMomentService },
                { provide: ReportService, useValue: mockReportService },
                { provide: CountryService, useValue: mockCountryService }
            ]
        });
    });

    beforeEach( inject( [MomentService, ReportService, CountryService],
        ( momentService: MomentService, reportService: ReportService, countryService: CountryService ) => {
            underTest = new PaymentReportComponent( momentService, reportService, countryService );
        }) );

    it( 'Method ngOnInit SHOULD call loadReport data WHEN called', () => {
        // given
        spyOn( underTest, 'loadReport' ).and.stub();

        // when
        underTest.ngOnInit()

        // then
        expect( underTest.loadReport ).toHaveBeenCalled();
    });

    it( 'Method loadReport SHOULD set all payment item WHEN called', () => {
        // given
        const payment1 = new Payment( '2020-02', 2000 );
        const payment2 = new Payment( '2020-03', 3000 );
        const payment3 = new Payment( '2020-04', 4000 );
        const payment4 = new Payment( '2020-05', 5000 );
        const payment5 = new Payment( '2020-01', 0 )
        const reports = [payment1, payment2, payment3, payment4];
        const expectedReports = [payment5, payment1, payment2, payment3, payment4];
        const expectedLatestMonths = ['2020-01', '2020-02', '2020-03', '2020-04', '2020-05'];
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( mockReportService, 'getPayments' ).and.returnValue( Observable.of( reports ) )
        spyOn( mockMomentService, 'getMonthsOfSelectedYear' ).and.returnValue( expectedLatestMonths )
        spyOn( underTest, 'hideLoader' ).and.stub();
        underTest.selectedYear = 2020

        // when
        underTest.loadReport();

        // then
        expect( mockReportService.getPayments ).toHaveBeenCalledWith( `${underTest.selectedYear}-01`, `${underTest.selectedYear}-12`, 12 );
        expect( underTest.payments ).not.toBeNull();
        expect( underTest.payments.length ).toEqual( 5 );
        expect( underTest.payments ).toEqual( expectedReports );
    });

    it( 'Method changeYear SHOULD call loadReport WHEN called', () => {
        // given
        const delta = -1;
        underTest.selectedYear = 2020;
        spyOn( underTest, 'hasPreviousTime' ).and.returnValue( true );
        spyOn( underTest, 'loadReport' ).and.stub();

        // when
        underTest.changeYear( delta );

        // then
        expect( underTest.loadReport ).toHaveBeenCalled();
    });

    it( 'Method hasPreviousTime SHOULD return true WHEN click time in range time', () => {
        // given
        const delta = 1;
        underTest.selectedYear = underTest.minimumValidYear + delta;

        // when
        const actual = underTest.hasPreviousTime();

        // then
        expect( actual ).toBe( true );
    });

    it( 'Method hasPreviousTime SHOULD return flse WHEN click time out of range time', () => {
        // given
        const delta = -1;
        underTest.selectedYear = underTest.minimumValidYear + delta;

        // when
        const actual = underTest.hasPreviousTime();

        // then
        expect( actual ).toBe( false );
    });

    it( 'Method hasNextTime SHOULD return true WHEN click time in range time', () => {
        // given
        const delta = -1;
        underTest.selectedYear = underTest.currentYear + delta;

        // when
        const actual = underTest.hasNextTime();

        // then
        expect( actual ).toBe( true );
    });

    it( 'Method hasNextTime SHOULD return false WHEN click time out of range time', () => {
        // given
        const delta = 1;
        underTest.selectedYear = underTest.currentYear + delta;

        // when
        const actual = underTest.hasNextTime();

        // then
        expect( actual ).toBe( false );
    });

    it( 'Method findPaidAmountBy SHOULD return paidAmount WHEN payment month is paid', () => {
        // given
        const payment1 = new Payment( '2020-02', 2000 );
        const payment2 = new Payment( '2020-03', 3000 );
        const month = '2020-03'
        const reports = [payment1, payment2];

        // when
        const actual = underTest.findPaidAmountBy( reports, month )

        // then
        expect( actual ).toEqual( 3000 );
    });

    it( 'Method findPaidAmountBy SHOULD return 0 WHEN payment month is not paid', () => {
        // given
        const payment1 = new Payment( '2020-02', 2000 );
        const payment2 = new Payment( '2020-03', 3000 );
        const month = '2020-04'
        const reports = [payment1, payment2];

        // when
        const actual = underTest.findPaidAmountBy( reports, month )

        // then
        expect( actual ).toEqual( 0 );
    });
});
