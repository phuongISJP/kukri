import { TestBed, inject } from '@angular/core/testing';
import { Observable } from 'rxjs/Observable';
import { AffiliateLinkTabComponent } from 'src/app/dashboard/sites/campaigns/campaigns-details/campaign-tabs/affiliate-link-tab';
import { Campaign, ProductFeed, QuickLink, TextLink } from 'src/app/shared/models';
import { CreativeService, SiteService } from 'src/app/shared/services';
import { Assert } from 'src/test/assert';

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
        spyOn( mockCreativeService, 'getQuickLink' ).and.returnValue( Observable.of( quickLink ) );
        spyOn( mockCreativeService, 'listTextLinks' ).and.returnValue( Observable.throw( error ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCreativeService.getQuickLink ).toHaveBeenCalledWith( siteId, campaignId );
        expect( mockCreativeService.listTextLinks ).toHaveBeenCalledWith( siteId, campaignId );
    });

    it('Method ngOnInit SHOULD set correct data WHEN api call is success', () => {
     // given
        underTest.campaign = new Campaign( campaignId, '' );
        const error: Error = new Error();
        const quickLink: QuickLink = new QuickLink();
        const textLinks: TextLink[] = [new TextLink()];
        spyOn( mockCreativeService, 'getQuickLink' ).and.returnValue( Observable.of( quickLink ) );
        spyOn( mockCreativeService, 'listTextLinks' ).and.returnValue( Observable.of( textLinks ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCreativeService.getQuickLink ).toHaveBeenCalledWith( siteId, campaignId );
        expect( mockCreativeService.listTextLinks ).toHaveBeenCalledWith( siteId, campaignId );
    } );

} );
