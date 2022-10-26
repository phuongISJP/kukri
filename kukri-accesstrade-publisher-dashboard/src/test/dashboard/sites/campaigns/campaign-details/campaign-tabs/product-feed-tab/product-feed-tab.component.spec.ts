import { TestBed, inject } from '@angular/core/testing';
import { Observable } from 'rxjs/Observable';
import { ProductFeedTabComponent } from 'src/app/dashboard/sites/campaigns/campaigns-details/campaign-tabs/product-feed-tab';
import { Campaign, ProductFeed } from 'src/app/shared/models';
import { CreativeService, SiteService } from 'src/app/shared/services';
import { Assert } from 'src/test/assert';

class MockCreativeService {
    getProductFeedUrl( siteId: number, campaignId: number ): Observable<ProductFeed> {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }
}

describe( 'ProductFeedTabComponent Test', () => {
    let underTest: ProductFeedTabComponent;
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
            underTest = new ProductFeedTabComponent(
                creativeService,
                siteService );
            }
        )
    );

    it('Method ngOnInit SHOULD set correct data WHEN api occurred error', () => {
        // given
        underTest.campaign = new Campaign( campaignId, '' );
        const error: Error = new Error();
        spyOn( mockCreativeService, 'getProductFeedUrl' ).and.returnValue( Observable.throw( error ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockCreativeService.getProductFeedUrl ).toHaveBeenCalledWith( siteId, campaignId );
    } );

    it('Method ngOnInit SHOULD set correct data WHEN api call is success', () => {
        // given
        const productFeed: ProductFeed = new ProductFeed();
        const productFeedUrl: string = 'product feed url';
        productFeed.baseUrl = productFeedUrl;
        underTest.campaign = new Campaign( campaignId, '' );

        spyOn( mockCreativeService, 'getProductFeedUrl' ).and.returnValue( Observable.of( productFeed ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.productFeedUrl ).toBe( productFeedUrl );
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockCreativeService.getProductFeedUrl ).toHaveBeenCalledWith( siteId, campaignId );
    } );

    it('Method onCopyLink SHOULD set correct data WHEN given true', () => {
        // when
        underTest.onCopyLink( true );

        // then
        expect( underTest.alertCopiedSwitch ).toBeTruthy();
    } );

    it('Method onCopyLink SHOULD do nothing WHEN given false', () => {
        // when
        underTest.onCopyLink( false );

        // then
        expect( underTest.alertCopiedSwitch ).toBeFalsy();
    } );
} );
