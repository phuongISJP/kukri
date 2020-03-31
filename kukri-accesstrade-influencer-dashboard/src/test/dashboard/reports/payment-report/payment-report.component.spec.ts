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
};

class MockReportService {
    getPayments(): Observable<Payment> { return null }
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

    it( 'Method loadReport SHOULD set all payment item of each WHEN called', () => {
        // given
        const payment1 = new Payment( 2000, 'PAID', '2020-01-20' );
        const payment2 = new Payment( 3000, 'PAID', '2020-02-20' );
        const payment3 = new Payment( 4000, 'PAID', '2020-03-21' );
        const payment4 = new Payment( 5000, 'PAID', '2020-04-23' );
        const payment5 = new Payment( 0, 'PAID', '2020-04-24' );
        const payment6 = new Payment( 0, 'UNPAID', '2020-05-25' );
        const reports = [payment1, payment2, payment3, payment4, payment5, payment6];
        const expectedPayments = [payment6, payment4, payment3, payment2, payment1];
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( mockReportService, 'getPayments' ).and.returnValue( Observable.of( reports ) )
        spyOn( underTest, 'hideLoader' ).and.stub();
        underTest.selectedYear = 2020

        // when
        underTest.loadReport();

        // then
        expect( mockReportService.getPayments ).toHaveBeenCalledWith( `${underTest.selectedYear}-01`, `${underTest.selectedYear}-12` );
        expect( underTest.payments ).not.toBeNull();
        expect( underTest.payments.length ).toEqual( 5 );
        expect( underTest.payments ).toEqual( expectedPayments );
    });

    it( 'Method changeYear SHOULD call loadReport WHEN click year has previous year', () => {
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

    it( 'Method changeYear SHOULD call loadReport WHEN click year has next year ', () => {
        // given
        const delta = 1;
        underTest.selectedYear = 2020;
        spyOn( underTest, 'hasNextTime' ).and.returnValue( true );
        spyOn( underTest, 'loadReport' ).and.stub();

        // when
        underTest.changeYear( delta );

        // then
        expect( underTest.loadReport ).toHaveBeenCalled();
    });

    it( 'Method changeYear SHOULD not call loadReport WHEN click year has not previous year ', () => {
        // given
        const delta = -1;
        underTest.selectedYear = 2020;
        spyOn( underTest, 'hasPreviousTime' ).and.returnValue( false );
        spyOn( underTest, 'loadReport' ).and.callThrough();

        // when
        underTest.changeYear( delta );

        // then
        expect( underTest.loadReport ).not.toHaveBeenCalled();
    });

    it( 'Method changeYear SHOULD not call loadReport WHEN click year has not next year ', () => {
        // given
        const delta = 1;
        underTest.selectedYear = 2020;
        spyOn( underTest, 'hasNextTime' ).and.returnValue( false );
        spyOn( underTest, 'loadReport' ).and.callThrough();

        // when
        underTest.changeYear( delta );

        // then
        expect( underTest.loadReport ).not.toHaveBeenCalled();
    });

    it( 'Method hasPreviousTime SHOULD return true WHEN click time in range time', () => {
        // given
        const delta = 1;
        underTest.selectedYear = underTest.miniumValidYear + delta ;

        // when
        const actual = underTest.hasPreviousTime();

        // then
        expect( actual ).toBe( true );
    });

    it( 'Method hasPreviousTime SHOULD return flse WHEN click time out of range time', () => {
        // given
        const delta = -1;
        underTest.selectedYear = underTest.miniumValidYear + delta ;

        // when
        const actual = underTest.hasPreviousTime();

        // then
        expect( actual ).toBe( false );
    });

    it( 'Method hasNextTime SHOULD return trueWHEN click time in range time', () => {
        // given
        const delta = -1;
        underTest.selectedYear = underTest.currentYear + delta ;

        // when
        const actual = underTest.hasNextTime();

        // then
        expect( actual ).toBe( true );
    });

    it( 'Method hasNextTime SHOULD return false WHE click time out of range time', () => {
        // given
        const delta = 1;
        underTest.selectedYear = underTest.currentYear + delta ;

        // when
        const actual = underTest.hasNextTime();

        // then
        expect( actual ).toBe( false );
    });
});
