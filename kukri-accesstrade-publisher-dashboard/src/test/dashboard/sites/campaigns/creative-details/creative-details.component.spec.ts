import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Observable, of } from 'rxjs';
import { CreativeDetailsComponent } from 'src/app/dashboard/sites/campaigns/creative-details/creative-details.component';
import { Banner, BannerGroup, Campaign } from 'src/app/shared/models';
import { CreativeService, SiteService } from 'src/app/shared/services';
import { Assert } from 'src/test/assert';

class MockActivatedRoute {
    params: Observable<any> = null;
}

class MockCreativeService {
    listBanners( siteId: number, campaignId: number ): Observable<BannerGroup[]> {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }
}

describe( 'CreativeDetailsComponent Test', () => {
    let underTest: CreativeDetailsComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const campaignId: number = 111;
    const siteId: number = 2222;
    const creativeGroupId: number = 33;
    const campaignStatus = 'Affiliated';
    const urlParameters = { 'campaignId': campaignId, 'creativeGroupId': creativeGroupId, 'campaignStatus': campaignStatus };

    beforeEach( () => {
        TestBed.configureTestingModule({
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: SiteService, useValue: mockSiteService }
            ]
        } );
    } );

    beforeEach( inject( [ ActivatedRoute, CreativeService, SiteService ],
        ( activatedRoute: ActivatedRoute,
            creativeService: CreativeService,
            siteService: SiteService) => {
            underTest = new CreativeDetailsComponent(
                activatedRoute,
                creativeService,
                siteService );
            }
        )
    );

    it('Method ngOnInit SHOULD set correct data WHEN api occurred error', () => {
        // given
        const error: Error = new Error();

        mockActivatedRoute.params = Observable.of( urlParameters );
        spyOn( mockCreativeService, 'listBanners' ).and.returnValue( Observable.throw( error ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( mockCreativeService.listBanners ).toHaveBeenCalledWith( siteId, campaignId );
    } );

    it('Method ngOnInit SHOULD set correct data WHEN api call is success', () => {
        // given
        const creativeGroup: BannerGroup = new BannerGroup();
        const creative1: Banner = new Banner();
        const creative2: Banner = new Banner();
        const creatives: Banner[] = [ creative1, creative2 ];
        creativeGroup.id = creativeGroupId;
        creativeGroup.creatives = creatives;
        const creativeGroups: BannerGroup[] = [ creativeGroup ];

        mockActivatedRoute.params = Observable.of( urlParameters );
        spyOn( mockCreativeService, 'listBanners' ).and.returnValue( of( creativeGroups ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.creativeGroups ).toEqual( creativeGroups );
        expect( underTest.creativeGroup ).toEqual( creativeGroup );
        expect( underTest.mainCreative ).toEqual( creative1 );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( mockCreativeService.listBanners ).toHaveBeenCalledWith( siteId, campaignId );
    } );
} );
