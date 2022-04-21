import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { AffiliateLinksTabComponent } from 'src/app/dashboard/sites/campaigns/creative-details/creative-tabs/affiliate-links-tab/affiliate-links-tab.component';
import { QuickLink, CreativeLinks } from 'src/app/shared/models';
import { CreativeService, SiteService } from 'src/app/shared/services';
import { Assert } from 'src/test/assert';

class MockCreativeService {
    getQuickLink( siteId: number, campaignId: number ): Observable<QuickLink> {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }
}

describe( 'AffiliateLinksTabComponent Test', () => {
    let underTest: AffiliateLinksTabComponent;
    const mockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    const campaignId: number = 111;
    const siteId: number = 2222;
    const quickLinkUrl: string = 'quickLinkUrl';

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
            siteService: SiteService) => {
            underTest = new AffiliateLinksTabComponent(
                creativeService,
                siteService );
            }
        )
    );

    it('Method ngOnInit SHOULD set correct data WHEN api occurred error', () => {
        // given
        const error: Error = new Error();
        underTest.campaignId = campaignId;

        spyOn( mockCreativeService, 'getQuickLink' ).and.returnValue( Observable.throw( error ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( mockCreativeService.getQuickLink ).toHaveBeenCalledWith( siteId, campaignId );
    } );

    it('Method ngOnInit SHOULD set correct data WHEN api call is success', () => {
        // given
        const quickLink: QuickLink = new QuickLink();
        quickLink.affiliateLink = quickLinkUrl;
        const creative: CreativeLinks = new CreativeLinks();
        underTest.creative = creative;
        underTest.campaignId = campaignId;

        spyOn( mockCreativeService, 'getQuickLink' ).and.returnValue( of( quickLink ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( underTest, 'createCustomCreative' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.createCustomCreative ).toHaveBeenCalledWith( creative, quickLinkUrl );
    } );

    it('Method createCustomCreative SHOULD set correct data WHEN called', () => {
        // given
        const imageLink: string = 'imageLink';
        const trackingTemplate: string = 'trackingTemplate';
        const finalUrl: string = 'finalUrl';
        const creative: CreativeLinks = new CreativeLinks();
        creative.imageLink = imageLink;
        creative.isGoogleAdsUrlsVisible = true;
        creative.trackingTemplate = trackingTemplate;
        creative.finalUrl = finalUrl;

        // when
        underTest.createCustomCreative( creative, quickLinkUrl )

        // then
        expect( underTest.creativeLinks ).not.toBeNull();
        expect( underTest.creativeLinks.affiliateLink ).toBe( quickLinkUrl );
        expect( underTest.creativeLinks.imageLink ).toBe( imageLink );
        expect( underTest.creativeLinks.isGoogleAdsUrlsVisible ).toBeTruthy();
        expect( underTest.creativeLinks.trackingTemplate ).toBe( trackingTemplate );
        expect( underTest.creativeLinks.finalUrl ).toBe( finalUrl );
    } );
} );
