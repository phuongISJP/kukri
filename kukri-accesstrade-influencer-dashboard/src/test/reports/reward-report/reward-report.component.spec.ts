import { TestBed, inject } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { Observable, of } from 'rxjs';
import { RewardReportComponent } from '../../../app/dashboard/reports/reward-report/reward-report.component';
import {
    RewardReport,
} from '../../../app/shared/models';
import { CountryService, MomentService, ReportService, SiteService } from '../../../app/shared/services';

export class MockRouter {
}

export class MockCountryService {
    getPublisherCountryCode(): Observable<string> { return null; }
    getZoneId(): Observable<string> { return null; }
}

export class MockMomentService {
    getMomentStartDateOfLatestMonths(): any { return null; }
}

export class MockReportService {
    getConversionGroupedByTransactionReport(): Observable<RewardReport[]> {
        return null;
    }
}

export class MockSiteService {
    getCurrentSiteId(): number {
        return null;
    }
}
describe("RewardReportComponent", () => {
    let underTest: RewardReportComponent;
    const mockRouter: MockRouter = new MockRouter();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockMomentService: MockMomentService = new MockMomentService();
    const mockReportService: MockReportService = new MockReportService();
    const mockSiteService: MockSiteService = new MockSiteService();

    beforeEach( () => {
        TestBed.configureTestingModule({
            providers: [
                        { provide: Router, useValue: mockRouter },
                        { provide: CountryService, useValue: mockCountryService },
                        { provide: MomentService, useValue: mockMomentService },
                        { provide: ReportService, useValue: mockReportService },
                        { provide: SiteService, useValue: mockSiteService}
            ]
        });
    });
    
    beforeEach( inject ([Router, CountryService, MomentService, ReportService, SiteService],
            (router: Router,
             countryService: CountryService,
             momentService: MomentService,
             reportService: ReportService,
             siteService: SiteService) => {
                 underTest = new RewardReportComponent(router, countryService, momentService,
                         reportService, siteService);
             })
    );
    
    it('Method ngOnInit SHOULD set correct report data WHEN API call is successful', ()  => {
        // given
        const expectedCountryCode = 'ID';
        const expectedZonedId: string = "Asia/Kuala_Lumpur";
        const expectedTime: string = "Mar 2020";
        const expectedSiteId: number = 2;
        const expectedRewards = initRewardReport();
        spyOn( mockCountryService, 'getPublisherCountryCode').and.returnValue( Observable.of( expectedCountryCode ) );
        spyOn( mockCountryService, 'getZoneId' ).and.returnValue( Observable.of( expectedZonedId ) );
        spyOn( mockMomentService, 'getMomentStartDateOfLatestMonths' ).and.returnValue( expectedTime );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteId );
        spyOn( mockReportService, 'getConversionGroupedByTransactionReport' ).and.returnValue( Observable.of( expectedRewards ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.countryCode ).toEqual(expectedCountryCode);
        expect( underTest.zoneId ).toEqual( expectedZonedId );
        expect( underTest.currentTime ).toEqual( expectedTime );
        expect( underTest.nextTime ).toEqual( expectedTime );
        expect( underTest.previousTime ).toEqual( expectedTime );
        expect( underTest.rewardReports ).toEqual( expectedRewards );
        expect ( underTest.showLoader ).toHaveBeenCalled();
        expect ( underTest.hideLoader ).toHaveBeenCalled();
    });

    function initRewardReport(): RewardReport[] {
        const rewardRaw1 = new RewardReport("2020-03-04T16:10:00+0000", "25342VAI", "35.00", "PENDING");
        const rewardRaw2 = new RewardReport("2020-03-04T16:10:00+0000", "25342VAI1", "40.00", "APPROVED");
        
        return [rewardRaw1, rewardRaw2];
    }
});