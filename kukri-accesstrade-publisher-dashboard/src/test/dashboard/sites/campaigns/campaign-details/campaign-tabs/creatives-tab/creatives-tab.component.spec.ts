import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import {
    CreativesTabComponent
} from 'src/app/dashboard/sites/campaigns/campaigns-details/campaign-tabs/creatives-tab';
import { Banner, BannerGroup, Campaign } from 'src/app/shared/models';
import { CreativeService, SiteService } from 'src/app/shared/services';

class MockCreativeService {
    listBanners( siteId: number, campaignId: number ): Observable<BannerGroup[]> {
        return of([]);
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }
}

describe( 'CreativesTabComponent Test', () => {
    let underTest: CreativesTabComponent;
    const mockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const campaignId: number = 111;
    const siteId: number = 2222;

    beforeEach( () => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: SiteService, useValue: mockSiteService }
            ]
        } );
    } );

    beforeEach( inject( [ CreativeService, SiteService ],
        ( creativeService: CreativeService,
            siteService: SiteService ) => {
            underTest = new CreativesTabComponent(
                creativeService,
                siteService );
            }
        )
    );

    it('Method ngOnInit SHOULD set correct data WHEN api occurred error', () => {
        // given
        underTest.campaign = new Campaign( campaignId, '' );
        const error: Error = new Error();
        spyOn( mockCreativeService, 'listBanners' ).and.returnValue( throwError( () =>  error ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockCreativeService.listBanners ).toHaveBeenCalledWith( siteId, campaignId );
    } );

    it('Method ngOnInit SHOULD set correct data WHEN api call is success', () => {
        // given
        const creativeGroup: BannerGroup = new BannerGroup();
        creativeGroup.creatives = [];
        const creativeGroups: BannerGroup[] = [ creativeGroup ];
        underTest.campaign = new Campaign( campaignId, '' );

        spyOn( mockCreativeService, 'listBanners' ).and.returnValue( of( creativeGroups ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( underTest, 'getCreativeGroupSizes' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.creativeGroups ).toBe( creativeGroups );
        expect( mockCreativeService.listBanners ).toHaveBeenCalledWith( siteId, campaignId );
    } );

    it('Method getCreativeGroupSizes SHOULD set correct data WHEN called', () => {
        // when
        const creativeGroup: BannerGroup = new BannerGroup();
        const creative1 = createCreative( 111, 222 );
        const creative2 = createCreative( 333, 444 );
        creativeGroup.creatives = [ creative1, creative2 ];
        const creativeGroups: BannerGroup[] = [ creativeGroup ];

        const creativeSizes: string = '111 x 222 · 333 x 444';

        // when
        underTest.getCreativeGroupSizes( creativeGroups );

        // then
        expect( underTest.creativeGroupSizes.length ).toBe( 1 );
        expect( underTest.creativeGroupSizes[0] ).toBe( creativeSizes );
    } );

    function createCreative( width: number, height:number ): Banner {
        const creative: Banner = new Banner();
        creative.width = width;
        creative.height = height;
        return creative;
    }
} );
