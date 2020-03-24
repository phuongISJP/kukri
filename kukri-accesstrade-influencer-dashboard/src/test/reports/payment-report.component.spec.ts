import { TestBed, inject } from '@angular/core/testing';
import { PaymentReportComponent } from '../../app/dashboard/reports/payment-report/payment-report.component';
import { PaymentsService } from '../../app/shared/services/payments';
import { MomentService } from '../../app/shared/services/common';
import { Payment } from '../../app/shared/models';
import { Observable } from 'rxjs';

class MockMomentService {
    getMomentStartDateOfLatestYears(): string {
        return '';
    }
    yearNumber(): number {
        return 0;
    }
    formatMonth(): string {
        return '';
    }
    getMonthToday(): string {
        return '';
    }
    getMoment(): string {
        return '';
    }
};

class MockPaymentsService {
    getPayments(): Observable<Payment> { return null };
};

describe( 'PaymentReportComponent', () => {
    let underTest: PaymentReportComponent;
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
            underTest = new PaymentReportComponent( momentService, paymentsService );
        }) );

    it( 'Method ngOnInit SHOULD call loadReport data WHEN called', () => {
        // given
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'loadReport' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.ngOnInit()

        // then
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.loadReport ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
    });

    it( 'Method loadReport SHOULD set all payment item not contain UNPAID status WHEN called', () => {
        // given
        const payment1 = new Payment( 2000, 'PAID', '2020-03-20' );
        const payment2 = new Payment( 3000, 'PAID', '2020-02-20' );
        const payment3 = new Payment( 4000, 'PAID', '2020-02-21' );
        const payment4 = new Payment( 5000, 'PAID', '2020-02-23' );
        const payment5 = new Payment( 6000, 'PAID', '2020-02-24' );
        const payment6 = new Payment( 7000, 'UNPAID', '2020-02-25' );
        const reports = [payment1, payment2, payment3, payment4, payment5, payment6];
        underTest.fromMonth = "2020-01";
        underTest.toMonth = "2020-03";
        spyOn( underTest, 'initTimeConditions' ).and.stub();
        spyOn( mockPaymentsService, 'getPayments' ).and.returnValue( Observable.of( reports ) )

        // when
        underTest.loadReport();

        // then
        expect( mockPaymentsService.getPayments ).toHaveBeenCalledWith( underTest.fromMonth, underTest.toMonth );
        expect( underTest.payments.length ).toEqual( 5 );
    });

    it( 'Method changeYear SHOULD call loadReport WHEN click year has previous year', () => {
        // given
        const delta = -1;
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hasPreviousTime' ).and.returnValue( true );
        spyOn( underTest, 'loadReport' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.changeYear( delta );

        // then
        expect( underTest.loadReport ).toHaveBeenCalled();
    });

    it( 'Method changeYear SHOULD call loadReport WHEN click year has next year ', () => {
        // given
        const delta = 1;
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hasNextTime' ).and.returnValue( true );
        spyOn( underTest, 'loadReport' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.changeYear( delta );

        // then
        expect( underTest.loadReport ).toHaveBeenCalled();
    });

    it( 'Method changeYear SHOULD not call loadReport WHEN click year has not previous year ', () => {
        // given
        const delta = -1;
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hasPreviousTime' ).and.returnValue( false );
        spyOn( underTest, 'loadReport' ).and.callThrough();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.changeYear( delta );

        // then
        expect( underTest.loadReport ).not.toHaveBeenCalled();
    });

    it( 'Method changeYear SHOULD not call loadReport WHEN click year has not next year ', () => {
        // given
        const delta = 1;
        underTest.currentTime = 2020;
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hasNextTime' ).and.returnValue( false );
        spyOn( underTest, 'loadReport' ).and.callThrough();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.changeYear( delta );

        // then
        expect( underTest.loadReport ).not.toHaveBeenCalled();
    });

    it( 'Method hasPreviousTime SHOULD return true WHEN click time in range time', () => {
        // given
        underTest.currentTime = 2021;
        underTest.previousYearPeriod = 2020;

        // when
        const actual = underTest.hasPreviousTime();

        // then
        expect( actual ).toBe( true );
    });

    it( 'Method hasPreviousTime SHOULD return false WHEN click time out of range time', () => {
        // given
        underTest.currentTime = 2019;
        underTest.previousYearPeriod = 2020;

        // when
        const actual = underTest.hasPreviousTime();

        // then
        expect( actual ).toBe( false );
    });

    it( 'Method hasNextTime SHOULD return true WHEN click time in range time', () => {
        // given
        underTest.currentTime = 2020;
        spyOn( mockMomentService, 'getMoment' ).and.returnValue( '2021-03-02' );
        spyOn( mockMomentService, 'yearNumber' ).and.returnValue( 2021 );

        // when
        const actual = underTest.hasNextTime();

        // then
        expect( actual ).toBe( true );
    });

    it( 'Method hasNextTime SHOULD return false WHEN click time out of range time', () => {
        // given
        underTest.currentTime = 2021;
        spyOn( mockMomentService, 'getMoment' ).and.returnValue( '2020-03-02' );
        spyOn( mockMomentService, 'yearNumber' ).and.returnValue( 2020 );

        // when
        const actual = underTest.hasNextTime();

        // then
        expect( actual ).toBe( false );
    });

    it( 'Method initTimeConditions SHOULD set correct data WHEN called', () => {
        // given
        underTest.periodChange = 0;
        spyOn( mockMomentService, 'getMomentStartDateOfLatestYears' ).and.returnValue( '2020-01-01' );
        spyOn( mockMomentService, 'formatMonth' ).and.returnValue( '2020-01' );
        spyOn( mockMomentService, 'getMonthToday' ).and.returnValue( '2020-03' );

        // when
        underTest.initTimeConditions();

        // then
        expect( underTest.fromMonth ).toEqual( '2020-01' );
        expect( underTest.toMonth ).toEqual( '2020-03' );
    });
});
