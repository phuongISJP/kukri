import { TestBed, inject } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { Observable, of } from 'rxjs';
import {
    RewardReportComponent,
    RewardReport,
    CountryService,
    MomentService,
    ReportService
} from '../../../../app';

export class MockRouter {
}

export class MockCountryService {
    getCountryCode(): string { return null; }
    getZoneId(): Observable<string> { return null; }
}

export class MockMomentService {
    getMomentStartDateOfLatestMonths(): any { return null; }
    getStartDateOfThisMonth(): string { return "2020-03-01";}
    addMonths(): string { return; }
}

export class MockReportService {
    getConversionGroupedByTransactionReport(): Observable<RewardReport[]> {
        return null;
    }
}
describe("RewardReportComponent", () => {
    let underTest: RewardReportComponent;
    const mockRouter: MockRouter = new MockRouter();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockMomentService: MockMomentService = new MockMomentService();
    const mockReportService: MockReportService = new MockReportService();

    beforeEach( () => {
        TestBed.configureTestingModule({
            providers: [
                        { provide: Router, useValue: mockRouter },
                        { provide: CountryService, useValue: mockCountryService },
                        { provide: MomentService, useValue: mockMomentService },
                        { provide: ReportService, useValue: mockReportService }
            ]
        });
    });
    
    beforeEach( inject ([Router, CountryService, MomentService, ReportService],
            (router: Router,
             countryService: CountryService,
             momentService: MomentService,
             reportService: ReportService) => {
                 underTest = new RewardReportComponent(router, countryService, momentService,
                         reportService);
             })
    );
    
    it('Method ngOnInit SHOULD set correct report data WHEN API call is successful', ()  => {
        // given
        const expectedCountryCode = 'ID';
        const expectedZonedId: string = "Asia/Kuala_Lumpur";
        const expectedTime: string = "2020-03-01";
        const expectedSiteId: number = 2;
        const expectedRewards = initRewardReport();
        spyOn( mockCountryService, 'getCountryCode').and.returnValue( expectedCountryCode );
        spyOn( mockCountryService, 'getZoneId' ).and.returnValue( Observable.of( expectedZonedId ) );
        spyOn( mockMomentService, 'getMomentStartDateOfLatestMonths' ).and.returnValue( expectedTime );
        spyOn( mockMomentService, 'getStartDateOfThisMonth' ).and.returnValue( expectedTime );
        spyOn( mockMomentService, 'addMonths' ).and.returnValue( expectedTime );
        spyOn( mockReportService, 'getConversionGroupedByTransactionReport' ).and.returnValue( Observable.of( expectedRewards ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.countryCode ).toEqual(expectedCountryCode);
        expect( underTest.zoneId ).toEqual( expectedZonedId );
        expect( underTest.firstDateOfThisMonth ).toEqual(expectedTime);
        expect( underTest.currentTime ).toEqual( expectedTime );
        expect( underTest.rewardReports ).toEqual( expectedRewards );
        expect ( underTest.showLoader ).toHaveBeenCalled();
        expect ( underTest.hideLoader ).toHaveBeenCalled();
    });

    it( 'Method getRewardDetailUrl SHOULD return correct URL WHEN call', () => {
        // given
        const rewardReport = new RewardReport( "2020-03-04T16:10:00", "1974921208", "35.00", "PENDING" );
        const expectedUrl = '/#/dashboard/reports/reward-detail?transactionId=1974921208&status=PENDING&conversionTime=2020-03-04T16:10:00';

        // when
        const actual = underTest.getRewardDetailUrl( rewardReport );

        // then
        expect( actual).toEqual( expectedUrl );
    } );

    function initRewardReport(): RewardReport[] {
        const rewardRaw1 = new RewardReport("2020-03-04T16:10:00+0000", "25342VAI", "35.00", "PENDING");
        const rewardRaw2 = new RewardReport("2020-03-04T16:10:00+0000", "25342VAI1", "40.00", "APPROVED");
        
        return [rewardRaw1, rewardRaw2];
    }
});