import { TestBed, inject } from '@angular/core/testing';
import { PaymentReportComponent } from '../../app/dashboard/reports/payment-report/payment-report.component';
import { PaymentsService } from '../../app/shared/services/payments';
import {  MomentService } from '../../app/shared/services/common';
import { Payment } from '../../app/shared/models';
import { Observable } from 'rxjs';

class MockMomentService {
    getMomentStartDateOfLatestYears(): string {
        return '';
    }
    formatYear(): string {
        return '';
    }
    getMoment(): string {
        return '';
    }
    getPeriodOfMonths(): string {
        return '';
    }
};

class MockPaymentsService {
    getPayments(): Observable<Payment> { return null };
};

describe('PaymentReportComponent', () => {
    let underTest: PaymentReportComponent;
    const mockPaymentsService = new MockPaymentsService();
    const mockMomentService = new MockMomentService();
    beforeEach(() => {

        TestBed.configureTestingModule({
            providers: [
                { provide: MomentService, useValue: mockMomentService },
                { provide: PaymentsService, useValue: mockPaymentsService }
            ]
        });
    });

    beforeEach( inject( [MomentService, PaymentsService],
            (momentService: MomentService, paymentsService: PaymentsService) => {
        underTest = new PaymentReportComponent(momentService, paymentsService);
    } ) );

    it( 'Method ngOnInit SHOULD call loadReport data WHEN called', () => {
        // given
        spyOn( underTest, 'loadReport' ).and.stub();

        // when
        underTest.ngOnInit()

        // then
        expect( underTest.loadReport ).toHaveBeenCalled();
     } );

    it( 'Method loadReport SHOULD set correct data WHEN called', () => {
        // given
        spyOn( underTest, 'reportDateTime' ).and.stub();
        spyOn( underTest, 'initTimeConditions' ).and.stub();
        spyOn( underTest, 'loadReportItems' ).and.stub();

        // when
        underTest.loadReport();

        // then
        expect( underTest.reportDateTime ).toHaveBeenCalled();
        expect( underTest.initTimeConditions ).toHaveBeenCalled();
        expect( underTest.loadReportItems ).toHaveBeenCalled();
     } );

    it( 'Method getYearWithConditions SHOULD return correct data WHEN called', () => {
        // given
        const timeChange = 0;
        const momentStartDateOfLatestYears = '2020-03-20';
        spyOn( mockMomentService, 'getMomentStartDateOfLatestYears' ).and.returnValue('2020-03-20');
        spyOn( mockMomentService, 'formatYear' ).and.returnValue('2020');

        // when
        underTest.getYearWithConditions(timeChange);

        // then
        expect( mockMomentService.getMomentStartDateOfLatestYears ).toHaveBeenCalledWith( timeChange );
        expect( mockMomentService.formatYear ).toHaveBeenCalledWith( momentStartDateOfLatestYears );
     } );

    it( 'Method getChangePreviousTime SHOULD set correct data WHEN called', () => {
        // given
        underTest.timeChange = 1;
        spyOn( underTest, 'loadReport' ).and.stub();

        // when
        underTest.getChangePreviousTime();

        // then
        expect( underTest.timeChange ).toEqual( 2 );
        expect( underTest.hasNextTime ).toBe( true );
     } );

    it( 'Method getChangeNextTime SHOULD cant not set data WHEN Year is out of the range.', () => {
        // given
        underTest.timeChange = 1;
        underTest.hasNextTime = false;
        spyOn( underTest, 'loadReport' ).and.stub();

        // when
        underTest.getChangeNextTime();

        // then
        expect( underTest.timeChange ).toEqual( 1 );
        expect( underTest.hasNextTime ).toBe( false );
     } );

    it( 'Method getChangeNextTime SHOULD set correct data WHEN Year is not out of the range.', () => {
        // given
        underTest.hasNextTime = true;
        spyOn( underTest, 'loadReport' ).and.stub();

        // when
        underTest.getChangeNextTime();

        // then
        expect( underTest.timeChange ).toEqual( -1 );
        expect( underTest.hasNextTime ).toBe( true );
     } );

});
