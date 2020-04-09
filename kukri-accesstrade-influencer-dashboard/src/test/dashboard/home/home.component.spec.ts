import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import {
    PublisherAccountService,
    CountryService,
    ReportService,
    LocalStorageService,
    HomeComponent,
    RewardSummaryReport,
    EngagementSummaryReport,
    MomentService,
    AcademyPost
} from '../../../app';
import { ActivatedRoute, Router, Params } from '@angular/router';

export class MockRouter {
    navigate(): void { }
};

class MockPublisherAccountService {
    generateSingleSignOnKey(): Observable<string> { return null };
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
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockRouter = new MockRouter();
    const mockReportService = new MockReportService();
    const mockCountryService = new MockCountryService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockMomentService = new MockMomentService();
    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: ReportService, useValue: mockReportService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: MomentService, useValue: mockMomentService }
            ]
        });
    });

    beforeEach( inject( [Router, PublisherAccountService, ReportService, CountryService, LocalStorageService, MomentService],
        ( router: Router,
            publisherAccountService: PublisherAccountService,
            reportService: ReportService,
            countryService: CountryService,
            localStorageService: LocalStorageService,
            momentService: MomentService ) => {
            underTest = new HomeComponent( router, publisherAccountService, reportService, countryService, localStorageService, momentService );
        }) );

    it( 'Method ngOnInit SHOULD set correct data WHEN API call is successful', () => {
        // given
        const countryCode = 'ID';
        const expectedAes256Secret = 'elaPvlF8F5UGvsg+xeJXX3WTrOmJ+IZYwwg0rg8fePN8KgkyBSUnG90/dRHat7IckJnD1Uk+uYppgIW/3ZmrTflUT/+W3OpkiMJ5EorK418=';
        const expectedAcademyData = initAcademyData( expectedAes256Secret );
        const expectedAcademmySeeMoreUrl = `https://academy.accesstrade.global/autologin.php?secret=${expectedAes256Secret}&redirect=influencer-marketing-19`;
        spyOn( mockPublisherAccountService, 'generateSingleSignOnKey' ).and.returnValue( Observable.of( expectedAes256Secret ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'getSummaryReport' ).and.stub();
        spyOn( underTest, 'initConditions' ).and.stub();
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( countryCode );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.academyData ).toEqual( expectedAcademyData );
        expect( underTest.academySeeMoreUrl ).toEqual( expectedAcademmySeeMoreUrl );
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.getSummaryReport ).toHaveBeenCalled();
        expect( underTest.initConditions ).toHaveBeenCalled();
        expect( underTest.countryCode ).toEqual( countryCode );
    });

    it( 'Method openSearch SHOULD navigate to search page WHEN called', () => {
        // given
        spyOn( mockRouter, 'navigate' ).and.stub();

        // when
        underTest.openSearch();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/product-search'] );
    });

    function initAcademyData( aes256Secret: string ): any {
        const shareSponsoredAdLinkPost = new AcademyPost( 
                'assets/images/accesstrade-academy.png',
                `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=how-to-share-sponsored-ad-link-in-facebook-2519`,
                'How to share sponsored ad link in Facebook?' );
        return [shareSponsoredAdLinkPost];
    }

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

});
