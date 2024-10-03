import { inject, TestBed } from '@angular/core/testing';
import { CampaignTabsComponent } from 'src/app/dashboard/sites/campaigns/campaigns-details/campaign-tabs/campaign-tabs.component';
import { Campaign } from 'src/app/shared/models';
import { CreativeService, SiteService } from 'src/app/shared/services';
import {Observable, of} from 'rxjs';
import {ActivatedRoute, Params, Router} from "@angular/router";

class MockCreativeService {
    listCreativeAvailabilities( siteId: number, campaignId: number ): Observable<Campaign> {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }
}

class MockRouter {
    navigate(): void { };
}

class MockActivatedRoute {
    queryParams: Observable<any> = null;
}
describe( 'CampaignTabsComponent Test', () => {
    let underTest: CampaignTabsComponent;
    const mockCreativeService = new MockCreativeService();
    const mockSiteService = new MockSiteService();
    let mockActivatedRoute = new MockActivatedRoute();
    let mockRouter = new MockRouter();
    const campaignId: number = 111;
    const siteId: number = 2222;
    const tabIndex: number = 1;

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        }
        mockActivatedRoute = {
            'queryParams': Observable.from( [{ 'tabIndex': tabIndex }] )
        };
        TestBed.configureTestingModule( {
            providers: [
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute }
            ]
        });
    });

    beforeEach(inject([CreativeService, SiteService, Router, ActivatedRoute],
            (
                creativeService: CreativeService, siteService: SiteService,
                router: Router, route: ActivatedRoute) => {
                underTest = new CampaignTabsComponent(creativeService, siteService, router, route);
            }
        )
    );

    it( 'Method ngOnInit SHOULD set correct data WHEN API call is successful', () => {
        // given
        const campaign: Campaign = new Campaign( campaignId, 'campaignName' );
        underTest.campaign = campaign;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        campaign.customCreativesAvailable = true;
        campaign.seoContentAvailable = true;
        campaign.productFeedAvailable = false;
        campaign.imageCreativeGroupAvailable = true;
        campaign.textLinksAvailable = false;
        campaign.quickLinkAvailable = true;
        campaign.affiliationStatus = 'APPROVED'
        spyOn( underTest, 'setCustomCreativeTabName' );
        spyOn( mockCreativeService, 'listCreativeAvailabilities' ).and.returnValue( Observable.of( campaign ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isCustomCreativeAvailable ).toBeTruthy();
        expect( underTest.isSeoContentAvailable ).toBeTruthy();
        expect( underTest.isProductFeedAvailable ).toBeFalsy();
        expect( underTest.isImageCreativeGroupAvailable ).toBeTruthy();
        expect( underTest.isTextLinksAvailable ).toBeFalsy();
        expect( underTest.isQuickLinkAvailable ).toBeTruthy();
        expect( underTest.isAffiliatedCampaign ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.setCustomCreativeTabName ).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD set correct data WHEN API call is not successful', () => {
        // given
        const campaign: Campaign = new Campaign( campaignId, 'campaignName' );
        underTest.campaign = campaign;
        const error: Error = new Error();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( mockCreativeService, 'listCreativeAvailabilities' ).and.returnValue( Observable.of( error ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isCustomCreativeAvailable ).toBeFalsy();
        expect( underTest.isSeoContentAvailable ).toBeFalsy();
        expect( underTest.isProductFeedAvailable ).toBeFalsy();
        expect( underTest.isImageCreativeGroupAvailable ).toBeFalsy();
        expect( underTest.isTextLinksAvailable ).toBeFalsy();
        expect( underTest.isQuickLinkAvailable ).toBeFalsy();
        expect( underTest.isAffiliatedCampaign ).toBeFalsy();
        expect( underTest.isLoading ).toBeFalsy();
    });

    it('Method setSelectedTabIndex SHOULD set correct data', () => {
        // given
        underTest.selectedTab = tabIndex;
        const params = {tabIndex: tabIndex};
        spyOn(mockActivatedRoute, 'queryParams').and.returnValue(of(params));

        // when
        underTest.setSelectedTabIndex();

        // then
        expect(underTest.selectedTab).toEqual(tabIndex);
    });

    it('Method tabChanged SHOULD navigate to correct url WHEN called', () => {
        // when
        underTest.tabChanged(tabIndex);

        // then
        expect(mockRouter.navigate).toHaveBeenCalledWith(['./'], {
            relativeTo: mockActivatedRoute,
            queryParams: { tabIndex: tabIndex },
        });
    });
});
