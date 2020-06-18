import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute, Params } from '@angular/router';
import { Observable, of } from 'rxjs';
import {
    ConversionReport,
    CountryService,
    ReportService,
    RewardDetailComponent,
    SiteService
} from '../../../../app';

export class MockActivatedRoute {
    params: Observable<Params> = null;
};

export class MockCountryService {
    getCountryCode(): string { return null; }
}

export class MockReportService {
    getRewardDetail(): Observable<ConversionReport> {
        return null;
    }
}

export class MockSiteService {
    getCurrentSiteId(): string { return ''; }
}

describe( "RewardDetailComponent", () => {
    let underTest: RewardDetailComponent;
    let mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockReportService: MockReportService = new MockReportService();
    const mockSiteService: MockSiteService = new MockSiteService();

    beforeEach( () => {
        mockActivatedRoute = {
            'params': Observable.from( [{ 'transactionId': '123456' }] )
        };

        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CountryService, useValue: mockCountryService },
                { provide: ReportService, useValue: mockReportService },
                { provide: SiteService, useValue: mockSiteService }
            ]
        } );
    } );

    beforeEach( inject( [ActivatedRoute, CountryService, ReportService, SiteService],
        ( route: ActivatedRoute,
            countryService: CountryService,
            reportService: ReportService,
            siteService: SiteService, ) => {
            underTest = new RewardDetailComponent( route, countryService, reportService, siteService );
        } )
    );

    it( 'Method ngOnInit SHOULD set correct reward detail WHEN called', () => {
        // given
        const expectedTransactionId = '123456';
        const expectedCountryCode = 'ID';
        const expectedSiteId = '2';
        const expectedRewardDetail = new ConversionReport();

        spyOn( mockCountryService, 'getCountryCode' ).and.returnValue( expectedCountryCode );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteId );
        spyOn( mockReportService, 'getRewardDetail' ).and.returnValue( Observable.of( expectedRewardDetail ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.countryCode ).toEqual( expectedCountryCode );
        expect( underTest.conversionReport ).toEqual( expectedRewardDetail );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockReportService.getRewardDetail ).toHaveBeenCalledWith( expectedTransactionId, expectedSiteId );
    } );

} );