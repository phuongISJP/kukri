import { TestBed, inject } from '@angular/core/testing';
import { LastestReportComponent } from '../../app/dashboard/reports/lastest-report/lastest-report.component';
import { PaymentsService } from '../../app/shared/services/payments';
import { MomentService } from '../../app/shared/services/common';
import { Payment } from '../../app/shared/models';
import { Observable } from 'rxjs';

class MockMomentService {
    getMoment(): string {
        return '';
    }
    yearNumber(): string {
        return '';
    }
};

class MockPaymentsService {
    getPayments(): Observable<Payment> { return null };
};

describe( 'LastestReportComponent', () => {
    let underTest: LastestReportComponent;
    const mockPaymentsService = new MockPaymentsService();
    const mockMomentService = new MockMomentService();
    beforeEach(() => {

        TestBed.configureTestingModule( {
            providers: [
                { provide: MomentService, useValue: mockMomentService },
                { provide: PaymentsService, useValue: mockPaymentsService }
            ]
        });
    });

    beforeEach( inject( [MomentService, PaymentsService],
        ( momentService: MomentService, paymentsService: PaymentsService ) => {
            underTest = new LastestReportComponent( momentService, paymentsService );
        }) );

    it( 'Method ngOnInit SHOULD call loadReport data WHEN called', () => {
        // given
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'loadReport' ).and.stub();

        // when
        underTest.ngOnInit()

        // then
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.loadReport ).toHaveBeenCalled();
    });

    it( 'Method loadReport SHOULD set 4 lastest payment item not contain UNPAID status WHEN called', () => {
        // given
        const payment1 = new Payment( 2000, 'PAID', '2020-03-20' );
        const payment2 = new Payment( 3000, 'PAID', '2020-02-20' );
        const payment3 = new Payment( 4000, 'PAID', '2020-02-21' );
        const payment4 = new Payment( 5000, 'PAID', '2020-02-23' );
        const payment5 = new Payment( 6000, 'PAID', '2020-02-24' );
        const payment6 = new Payment( 7000, 'UNPAID', '2020-02-25' );
        const reports = [payment1, payment2, payment3, payment4, payment5, payment6];
        const expectedPayments = [payment2, payment3, payment4, payment5];
        spyOn( mockPaymentsService, 'getPayments' ).and.returnValue( Observable.of( reports ) );
        spyOn( underTest, 'getLatestPayments' ).and.returnValue(expectedPayments);
        spyOn( underTest, 'hideLoader' ).and.stub();
        underTest.currentYear = 2020;

        // when
        underTest.loadReport();

        // then
        expect( mockPaymentsService.getPayments ).toHaveBeenCalledWith( `${underTest.currentYear}-01`, `${underTest.currentYear}-12` );
        expect( underTest.payments ).not.toBeNull();
        expect( underTest.payments.length ).toEqual( 4 );
        expect( underTest.payments ).toEqual( expectedPayments );
    });

    it( 'Method getLatestPayments SHOULD return report has 4 lastest item WHEN called', () => {
        // given
        const payment1 = new Payment( 2000, 'PAID', '2020-03-20' );
        const payment2 = new Payment( 3000, 'PAID', '2020-02-20' );
        const payment3 = new Payment( 4000, 'PAID', '2020-02-21' );
        const payment4 = new Payment( 5000, 'PAID', '2020-02-23' );
        const payment5 = new Payment( 6000, 'PAID', '2020-02-24' );
        const reports = [payment1, payment2, payment3, payment4, payment5];
        const expectedPayments = [payment2, payment3, payment4, payment5];
        underTest.payments = reports;
        spyOn( underTest.payments, 'slice' ).and.returnValue(expectedPayments);

        // when
        const actual = underTest.getLatestPayments()

        // then
        expect( actual ).not.toBeNull();
        expect( actual.length ).toEqual( 4 );
        expect( actual ).toEqual( expectedPayments );
    });
});
