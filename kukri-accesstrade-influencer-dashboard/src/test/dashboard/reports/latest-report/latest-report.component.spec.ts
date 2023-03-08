import { TestBed, inject } from '@angular/core/testing';
import { Observable } from 'rxjs';
import {
    CountryService,
    ReportService,
    MomentService,
    LatestReportComponent,
    RewardReport,
    Payment,
    SiteService
} from '../../../../app';

export class MockCountryService {
    getCountryCode(): string { return null; }
    getZoneId(): Observable<string> { return null; }
}

export class MockReportService {
    getConversionGroupedByTransactionReport(): Observable<RewardReport[]> {
        return null;
    }
    getPayments(...params : any): Observable<any> { return null }
}

class MockMomentService {
    addMonths(): string {
        return '';
    }
    getMonthToday(): string {
        return '';
    }
};

class MockSiteService {
    getCurrentSiteId(): string { return '2' };
};

describe( "LatestReportComponent", () => {
    let underTest: LatestReportComponent;
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockReportService: MockReportService = new MockReportService();
    const mockMomentService: MockMomentService = new MockMomentService();
    const mockSiteService: MockSiteService = new MockSiteService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CountryService, useValue: mockCountryService },
                { provide: ReportService, useValue: mockReportService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: SiteService, useValue: mockSiteService }
            ]
        });
    });

    beforeEach( inject( [CountryService, ReportService, MomentService, SiteService],
        ( countryService: CountryService, reportService: ReportService, momentService: MomentService, siteService: SiteService ) => {
            underTest = new LatestReportComponent( countryService, reportService, momentService, siteService );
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

    function initRewardReport(): RewardReport[] {
        const rewardRaw1 = new RewardReport( "2020-03-04T16:10:00+0000", "25342VAI", "35.00", "PENDING" );
        const rewardRaw2 = new RewardReport( "2020-03-04T16:10:00+0000", "25342VAI1", "40.00", "APPROVED" );

        return [rewardRaw1, rewardRaw2];
    }

    it( 'Method loadReport SHOULD set lastest payments item WHEN called', () => {
        // given
        const payment1 = new Payment( '2020-01', 4000 );
        const payment2 = new Payment( '2020-02', 5000 );
        const payment3 = new Payment( '2020-03', 6000 );
        const payment4 = new Payment( '2020-04', 7000 );
        const reports = [payment1, payment2, payment3, payment4];
        const expectedToMonth = '2020-04';
        spyOn( mockMomentService, 'getMonthToday' ).and.returnValue( expectedToMonth );
        spyOn( mockReportService, 'getPayments' ).and.returnValue( Observable.of( reports ) );

        // when
        underTest.loadPayments();

        // then
        expect( mockReportService.getPayments ).toHaveBeenCalledWith( null, expectedToMonth, 4 );
        expect( underTest.payments ).not.toBeNull();
        expect( underTest.payments.length ).toEqual( 4 );
        expect( underTest.payments ).toEqual( reports );
    });

    it( 'Method getRewardDetailUrl SHOULD return correct URL WHEN call', () => {
        // given
        const rewardReport = new RewardReport( "2020-03-04T16:10:00", "1974921208", "35.00", "PENDING" );
        const expectedUrl = '/#/dashboard/reports/reward-detail?transactionId=1974921208&status=PENDING&conversionTime=2020-03-04T16:10:00';

        // when
        const actual = underTest.getRewardDetailUrl( rewardReport );

        // then
        expect( actual ).toEqual( expectedUrl );
    } );
});