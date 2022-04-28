import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { AffiliateLinksTabComponent } from 'src/app/dashboard/sites/campaigns/creative-details/creative-tabs/affiliate-links-tab/affiliate-links-tab.component';
<<<<<<< HEAD
import { QuickLink, CreativeLinks } from 'src/app/shared/models';
import { CreativeService, SiteService } from 'src/app/shared/services';
=======
import { Banner, CustomCreative, QuickLink } from 'src/app/shared/models';
>>>>>>> feat/10870/affiliate-detail-page-for-banners-tab-prototyping-and-development
import { Assert } from 'src/test/assert';

describe( 'AffiliateLinksTabComponent Test', () => {
    let underTest: AffiliateLinksTabComponent;

    beforeEach( () => {
        TestBed.configureTestingModule({});
    } );

    beforeEach(
        inject( [], () => {
            underTest = new AffiliateLinksTabComponent();
        } )
    );

    it('Method ngOnInit SHOULD call method WHEN called', () => {
        // given
        const creative: CreativeLinks = new CreativeLinks();
        underTest.creative = creative;
        spyOn( underTest, 'createCustomCreative' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.createCustomCreative ).toHaveBeenCalledWith( creative );
    } );

    it('Method createCustomCreative SHOULD set correct data WHEN called', () => {
        // given
        const affiliateLink: string = 'affiliateLink';
        const imageLink: string = 'imageLink';
        const trackingTemplate: string = 'trackingTemplate';
        const finalUrl: string = 'finalUrl';
        const creative: CreativeLinks = new CreativeLinks();
        creative.affiliateLink = affiliateLink;
        creative.imageLink = imageLink;
        creative.isGoogleAdsUrlsVisible = true;
        creative.trackingTemplate = trackingTemplate;
        creative.finalUrl = finalUrl;

        // when
        underTest.createCustomCreative( creative )

        // then
        expect( underTest.creativeLinks ).not.toBeNull();
        expect( underTest.creativeLinks.affiliateLink ).toBe( affiliateLink );
        expect( underTest.creativeLinks.imageLink ).toBe( imageLink );
        expect( underTest.creativeLinks.isGoogleAdsUrlsVisible ).toBeTruthy();
        expect( underTest.creativeLinks.trackingTemplate ).toBe( trackingTemplate );
        expect( underTest.creativeLinks.finalUrl ).toBe( finalUrl );
    } );
} );
