import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { ActivatedRoute, Router, Params } from '@angular/router';
import {
    CountryService,
    ReportService,
    LocalStorageService,
    HomeComponent,
    RewardSummaryReport,
    EngagementSummaryReport,
    MomentService
} from '../../../app';

class MockRouter {
    navigate(): void { }
};

class MockMomentService {
};

class MockReportService {
    getMonthlyEngagementReport( zoneId: string ): Observable<EngagementSummaryReport> {
        return Observable.of( null );
    }
    getRewardsSummaryReport( zoneId: string ): Observable<RewardSummaryReport> {
        return Observable.of( null );
    }
};

class MockCountryService {
    getZoneId(): Observable<String> {
        return Observable.of( null );
    }
};

class MockLocalStorageService {
    getStringItem(): string { return null };
};

describe( 'HomeComponent', () => {
    let underTest: HomeComponent;
    const mockRouter = new MockRouter();
    const mockReportService = new MockReportService();
    const mockCountryService = new MockCountryService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockMomentService = new MockMomentService();
    beforeEach(() => {

        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: ReportService, useValue: mockReportService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: MomentService, useValue: mockMomentService }
            ]
        });
    });

    beforeEach( inject( [Router, ReportService, CountryService, LocalStorageService, MomentService],
        (
            router: Router,
            reportService: ReportService,
            countryService: CountryService,
            localStorageService: LocalStorageService,
            momentService: MomentService) => {
            underTest = new HomeComponent( router, reportService, countryService, localStorageService, momentService );
        }) );

    it( 'Method ngOnInit SHOULD call correct methods WHEN called', () => {
        // given
        const countryCode = 'ID';
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( countryCode );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'getSummaryReport' ).and.stub();
        spyOn( underTest, 'initConditions' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.countryCode ).toEqual( countryCode );
    });

    it( 'Method getSummaryReport SHOULD set correct summary report WHEN summary API call is successful', () => {
        // given
        const zoneId = "Asia/Jakarta";
        const engagementSummaryReport = new EngagementSummaryReport();
        const rewardSummaryReport = new RewardSummaryReport();
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getMonthlyEngagementReport" ).and.returnValue( Observable.of( engagementSummaryReport ) );
        spyOn( mockReportService, "getRewardsSummaryReport" ).and.returnValue( Observable.of( rewardSummaryReport ) );
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.getSummaryReport();

        // then
        expect( underTest.zoneId ).toBe( zoneId );
        expect( underTest.engagementSummaryReport ).toBe( engagementSummaryReport );
        expect( underTest.rewardSummaryReport ).toBe( rewardSummaryReport );
    });

    it( 'Method getSummaryReport SHOULD not set summary report undefined WHEN getMonthlyEngagementReport API call is failed', () => {
        // given
        const zoneId = "Asia/Jakarta";
        const engagementSummaryReport = new EngagementSummaryReport();
        const rewardSummaryReport = new RewardSummaryReport();
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getMonthlyEngagementReport" ).and.returnValue( Observable.throw( engagementSummaryReport ) );
        spyOn( mockReportService, "getRewardsSummaryReport" ).and.returnValue( Observable.of( rewardSummaryReport ) );
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( underTest, 'setDefaultRewardDetails' ).and.stub();

        // when
        underTest.getSummaryReport();

        // then
        expect( underTest.zoneId ).toBe( zoneId );
        expect( underTest.engagementSummaryReport ).toBeUndefined();
        expect( underTest.rewardSummaryReport ).toBeUndefined();
    });

    it( 'Method getSummaryReport SHOULD not set summary report undefined WHEN getRewardsSummaryReport API call is failed', () => {
        // given
        const zoneId = "Asia/Jakarta";
        const engagementSummaryReport = new EngagementSummaryReport();
        const rewardSummaryReport = new RewardSummaryReport();
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.of( zoneId ) );
        spyOn( mockReportService, "getMonthlyEngagementReport" ).and.returnValue( Observable.of( engagementSummaryReport ) );
        spyOn( mockReportService, "getRewardsSummaryReport" ).and.returnValue( Observable.throw( rewardSummaryReport ) );
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( underTest, 'setDefaultRewardDetails' ).and.stub();

        // when
        underTest.getSummaryReport();

        // then
        expect( underTest.zoneId ).toBe( zoneId );
        expect( underTest.engagementSummaryReport ).toBeUndefined();
        expect( underTest.rewardSummaryReport ).toBeUndefined();
    });

    it( 'Method getSummaryReport SHOULD not set summary report WHEN getZoneId API call is failed', () => {
        // given
        const zoneId = "Asia/Jakarta";
        const engagementSummaryReport = new EngagementSummaryReport();
        const rewardSummaryReport = new RewardSummaryReport();
        spyOn( mockCountryService, "getZoneId" ).and.returnValue( Observable.throw( zoneId ) );
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( mockReportService, "getMonthlyEngagementReport" ).and.returnValue( Observable.of( engagementSummaryReport ) );
        spyOn( mockReportService, "getRewardsSummaryReport" ).and.returnValue( Observable.of( rewardSummaryReport ) );
        spyOn( underTest, 'setDefaultRewardDetails' ).and.stub();

        // when
        underTest.getSummaryReport();

        // then
        expect( underTest.engagementSummaryReport ).toBeUndefined();
        expect( underTest.rewardSummaryReport ).toBeUndefined();
    });

});