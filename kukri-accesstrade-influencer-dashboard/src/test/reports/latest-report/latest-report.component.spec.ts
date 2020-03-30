import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { LatestReportComponent } from '../../../app/dashboard/reports/latest-report/latest-report.component';
import {
    RewardReport,
    Payment
} from '../../../app/shared/models';
import { CountryService, ReportService, MomentService } from '../../../app/shared/services';

export class MockCountryService {
    getCountryCode(): string { return null; }
    getZoneId(): Observable<string> { return null; }
}

export class MockReportService {
    getConversionGroupedByTransactionReport(): Observable<RewardReport[]> {
        return null;
    }
    getPayments(): Observable<Payment> { return null };
}

class MockMomentService {
    addMonths(): string {
        return '';
    }
    getMonthToday(): string {
        return '';
    }
};

describe( "LatestReportComponent", () => {
    let underTest: LatestReportComponent;
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockReportService: MockReportService = new MockReportService();
    const mockMomentService: MockMomentService = new MockMomentService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: ReportService, useValue: mockReportService },
                { provide: MomentService, useValue: mockMomentService }
            ]
        });
    });

    beforeEach( inject( [CountryService, ReportService, MomentService],
        ( countryService: CountryService, reportService: ReportService, momentService: MomentService ) => {
            underTest = new LatestReportComponent( countryService, reportService, momentService );
        }) );

    it( 'Method ngOnInit SHOULD set correct report data WHEN API call is successful', () => {
        // given
        const expectedCountryCode = 'ID';
        const expectedZonedId: string = "Asia/Kuala_Lumpur";
        const expectedRewards = initRewardReport();
        spyOn( mockCountryService, 'getCountryCode' ).and.returnValue( expectedCountryCode );
        spyOn( mockCountryService, 'getZoneId' ).and.returnValue( Observable.of( expectedZonedId ) );
        spyOn( mockReportService, 'getConversionGroupedByTransactionReport' ).and.returnValue( Observable.of( expectedRewards ) );
        spyOn( underTest, 'loadPayments' ).and.stub();
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.countryCode ).toEqual( expectedCountryCode );
        expect( underTest.rewardReports ).toEqual( expectedRewards );
        expect( underTest.zoneId ).toEqual( expectedZonedId );
        expect( underTest.loadPayments ).toHaveBeenCalled();
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
    });

    it( 'Method loadReport SHOULD set 4 lastest payment item not contain UNPAID status WHEN called', () => {
        // given
        const payment1 = new Payment( 2000, 'PAID', '2020-03-20' );
        const payment2 = new Payment( 3000, 'PAID', '2020-02-20' );
        const payment3 = new Payment( 4000, 'PAID', '2020-02-21' );
        const payment4 = new Payment( 5000, 'PAID', '2020-02-23' );
        const payment5 = new Payment( 6000, 'PAID', '2020-02-24' );
        const payment6 = new Payment( 0, 'UNPAID', '2020-02-25' );
        const reports = [payment1, payment2, payment3, payment4, payment5, payment6];
        const expectedPayments = [payment2, payment3, payment4, payment5];
        const expectedMonthToday = '2020-04';
        const expectedFourMonthsAgo = '2020-01';
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( mockMomentService, 'getMonthToday' ).and.returnValue( expectedMonthToday );
        spyOn( mockMomentService, 'addMonths' ).and.returnValue( expectedFourMonthsAgo );
        spyOn( mockReportService, 'getPayments' ).and.returnValue( Observable.of( reports ) );
        spyOn( underTest, 'getLatestPayments' ).and.returnValue( expectedPayments );
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.loadPayments();

        // then
        expect( mockReportService.getPayments ).toHaveBeenCalledWith( expectedFourMonthsAgo, expectedMonthToday );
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
        spyOn( underTest.payments, 'slice' ).and.returnValue( expectedPayments );

        // when
        const actual = underTest.getLatestPayments()

        // then
        expect( actual ).not.toBeNull();
        expect( actual.length ).toEqual( 4 );
        expect( actual ).toEqual( expectedPayments );
    });

    function initRewardReport(): RewardReport[] {
        const rewardRaw1 = new RewardReport( "2020-03-04T16:10:00+0000", "25342VAI", "35.00", "PENDING" );
        const rewardRaw2 = new RewardReport( "2020-03-04T16:10:00+0000", "25342VAI1", "40.00", "APPROVED" );

        return [rewardRaw1, rewardRaw2];
    }
});