import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import {
    ConversionReport,
    CountryService,
    ReportService,
    RewardDetailComponent,
    SiteService
} from '../../../../app';

export class MockActivatedRoute {
};

export class MockCountryService {
    getCountryCode(): string { return null; }
    getZoneId(): Observable<string> { return null; }
};

export class MockReportService {
    getRewardDetail(...params : any): Observable<ConversionReport> {
        return null;
    }
};

export class MockRouter{
};

export class MockSiteService {
    getCurrentSiteId(): string { return null };
};

describe( "RewardDetailComponent", () => {
    let underTest: RewardDetailComponent;
    let mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockReportService: MockReportService = new MockReportService();
    const mockRouter: MockRouter = new MockRouter();
    const mockSiteService: MockSiteService = new MockSiteService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CountryService, useValue: mockCountryService },
                { provide: ReportService, useValue: mockReportService },
                { provide: Router, useValue: mockRouter },
                { provide: SiteService, useValue: mockSiteService }
            ]
        } );
    } );

    beforeEach( inject( [ActivatedRoute, CountryService, ReportService, Router, SiteService],
        ( route: ActivatedRoute,
            countryService: CountryService,
            reportService: ReportService,
            router: Router,
            siteService: SiteService ) => {
            underTest = new RewardDetailComponent( route, countryService, reportService, router, siteService );
        } )
    );

    it( 'Method ngOnInit SHOULD set correct data WHEN called', () => {
        // given
        const expectedCountryCode = 'ID';
        const expectedZonedId: string = 'Asia/Kuala_Lumpur';

        spyOn( mockCountryService, 'getCountryCode' ).and.returnValue( expectedCountryCode );
        spyOn( mockCountryService, 'getZoneId' ).and.returnValue( Observable.of( expectedZonedId ) );
        spyOn( underTest, 'loadRewardDetail' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.countryCode ).toEqual( expectedCountryCode );
        expect( underTest.zoneId ).toEqual( expectedZonedId );
        expect( underTest.loadRewardDetail ).toHaveBeenCalled();
    } );

    it( 'Method loadRewardDetail SHOULD set correct reward detail WHEN not occurred error', () => {
        // given
        const zonedId: string = 'Asia/Kuala_Lumpur';
        underTest.zoneId = zonedId;
        const param = 'param';
        const siteId = '2';

        spyOn( underTest, 'getParameter' ).and.returnValue( param );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( mockReportService, 'getRewardDetail' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
        spyOn( underTest, 'navigatePageNotFound' ).and.stub();

        // when
        underTest.loadRewardDetail();

        // then
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.getParameter ).toHaveBeenCalled();
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockReportService.getRewardDetail ).toHaveBeenCalledWith( param, param, param, siteId, zonedId );
        expect( underTest.navigatePageNotFound ).toHaveBeenCalled();
    } );

    it( 'Method loadRewardDetail SHOULD call navigatePageNotFound WHEN occurred error', () => {
        // given
        const zonedId: string = 'Asia/Kuala_Lumpur';
        underTest.zoneId = zonedId;
        const param = 'param';
        const siteId = '2';
        const expectedRewardDetail = new ConversionReport();

        spyOn( underTest, 'getParameter' ).and.returnValue( param );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( mockReportService, 'getRewardDetail' ).and.returnValue( Observable.of( expectedRewardDetail ) );
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();

        // when
        underTest.loadRewardDetail();

        // then
        expect( underTest.conversionReport ).toEqual( expectedRewardDetail );
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.getParameter ).toHaveBeenCalled();
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockReportService.getRewardDetail ).toHaveBeenCalledWith( param, param, param, siteId, zonedId );
    } );

} );