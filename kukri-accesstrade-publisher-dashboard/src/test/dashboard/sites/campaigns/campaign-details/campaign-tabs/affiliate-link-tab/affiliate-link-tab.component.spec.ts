import { TestBed, inject } from '@angular/core/testing';
import { AffiliateLinkTabComponent } from 'src/app/dashboard/sites/campaigns/campaigns-details/campaign-tabs/affiliate-link-tab';
import { Campaign, ProductFeed, QuickLink, TextLink } from 'src/app/shared/models';
import { CreativeService, SiteService } from 'src/app/shared/services';
import { Assert } from 'src/test/assert';
import { Observable, of, throwError } from 'rxjs';

class MockCreativeService {
    getQuickLink( siteId: number, campaignId: number ): Observable<QuickLink> {
        return null;
    }

    listTextLinks( siteId: number, campaignId: number ): Observable<TextLink[]> {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }
}

describe( 'AffiliateLinkTabComponent Test', () => {
    let underTest: AffiliateLinkTabComponent;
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
            underTest = new AffiliateLinkTabComponent(
                creativeService,
                siteService );
            }
        )
    );

    it( 'Method ngOnInit SHOULD set correct data WHEN api occurred error', () => {
        // given
        underTest.campaign = new Campaign( campaignId, '' );
        const error: Error = new Error();
        const quickLink: QuickLink = new QuickLink();
        spyOn( mockCreativeService, 'getQuickLink' ).and.returnValue( throwError( error ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( underTest, 'getTextLinks' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeTruthy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCreativeService.getQuickLink ).toHaveBeenCalledWith( siteId, campaignId );
        expect( underTest.getTextLinks ).toHaveBeenCalled();
    });

    it('Method ngOnInit SHOULD set correct data WHEN api call is success', () => {
     // given
        underTest.campaign = new Campaign( campaignId, '' );
        const quickLink: QuickLink = new QuickLink();
        const textLinks: TextLink[] = [new TextLink()];
        spyOn( mockCreativeService, 'getQuickLink' ).and.returnValue( of( quickLink ) );
        spyOn( underTest, 'getTextLinks' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeTruthy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCreativeService.getQuickLink ).toHaveBeenCalledWith( siteId, campaignId );
        expect( underTest.getTextLinks ).toHaveBeenCalled();
    } );

    it( 'Method getTextLinks SHOULD set data WHEN api call is successful', () => {
        // given
        const affiliateLink = "affiliateLink";
        const textLink: TextLink = new TextLink();
        textLink.affiliateLink = affiliateLink;
        const textLinks: TextLink[] = [textLink];
        spyOn( mockCreativeService, 'listTextLinks' ).and.returnValue( of( textLinks ) );

        // when
        underTest.getTextLinks();

        // then
        expect( underTest.textLinks ).toBe(textLinks);
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
    });

    it( 'Method getTextLinks SHOULD not set data WHEN api call is not successful', () => {
        // given
        spyOn( mockCreativeService, 'listTextLinks' ).and.returnValue( throwError( "" ) );

        // when
        underTest.getTextLinks( );

        // then
        expect( underTest.textLinks ).toBeUndefined();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy()
    });
} );
