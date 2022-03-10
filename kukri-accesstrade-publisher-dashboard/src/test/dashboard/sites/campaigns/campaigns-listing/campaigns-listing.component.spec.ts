import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import { CampaignService, SiteService, CampaignTabService, PublisherAccountService } from 'src/app';
import { CampaignsListingComponent } from 'src/app/dashboard/sites/campaigns/campaigns-listing/campaigns-listing.component';
import { LocalStorageService } from 'src/app/shared/services/common/local-storage.service';
import { Campaign, Item } from 'src/app';

class MockCampaignService {
    listFastestGrowingCampaigns( siteId: number ): Observable<Campaign[]> {
        return null;
    }

    listTopCampaigns( siteId: number ): Observable<Campaign[]> {
        return null;
    }

    listPausedCampaigns( siteId: number ): Observable<Campaign[]> {
        return null;
    }

    listTerminatedCampaigns( siteId: number ): Observable<Campaign[]> {
        return null;
    }

    listFeaturedCampaigns( siteId: number ): Observable<Campaign[]> {
      return null;
    }

    listAffiliatedCampaigns( siteId: number, keyword: string, selectedCategories: Item[],
            selectedCampaignTypes: Item[], selectedCountries: Item[] ): Observable<Campaign[]> {
        return null;
    }

    listRejectedCampaigns( siteId: number, keyword: string, selectedCategories: Item[],
            selectedCampaignTypes: Item[], selectedCountries: Item[] ): Observable<Campaign[]> {
        return null;
    }

    listUnaffiliatedCampaigns( siteId: number, keyword: string, selectedCategories: Item[],
            selectedCampaignTypes: Item[], selectedCountries: Item[] ): Observable<any> {
        return null;
    }
}

class MockPublisherAccountService {
}

class MockLocalStorageService {
}

class MockSiteService {
    getCurrentSiteId() {
    }
}

class MockCampaignTabService {
  }

class MockRouter {
}

export class MockActivatedRoute {
    params: Observable<Params> = null;
};

describe('CampaignsListingComponent', () => {
    let underTest: CampaignsListingComponent;

    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockCampaignTabService = new MockCampaignTabService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockRouter = new MockRouter();
    let mockActivatedRoute = new MockActivatedRoute();

    const rejectedCampaignId: number = 66;
    const rejectedCampaignName: string = "Test campaign 66";
    const rejectedCampaigns: Campaign[] = [ new Campaign( rejectedCampaignId, rejectedCampaignName ) ];
    const keyword: string = '';
    const selectedCampaignCategories = [];
    const selectedCampaignTypes = [];
    const selectedCountries = [];

    beforeEach(() => {
        mockActivatedRoute = {
            'params': Observable.from( [{ 'tab': "Available" }] )
        };
        TestBed.configureTestingModule({
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CampaignTabService, useValue: mockCampaignTabService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute }
            ]
        });
    });

    beforeEach(
        inject(
            [Router, CampaignService, SiteService, CampaignTabService, LocalStorageService, PublisherAccountService, ActivatedRoute],
            (
                router: Router,
                campaignService: CampaignService,
                siteService: SiteService,
                campaignTabService: CampaignTabService,
                localStorageService: LocalStorageService,
                publisherAccountService: PublisherAccountService,
                activatedRoute: ActivatedRoute) => {
                    underTest = new CampaignsListingComponent(
                        router,
                        campaignService,
                        siteService,
                        campaignTabService,
                        localStorageService,
                        publisherAccountService,
                        activatedRoute);
                }
        )
    );

    it( 'Method ngOnInit SHOULD call correct methods and set values WHEN API call is successful', () => {
        // given
        const currentSiteId: number = 2;
        const campaignId = 15;
        const campaignName = "Test campaign";
        const expectedCampaigns: Campaign[] = [ new Campaign( campaignId, campaignName ) ];
        const expectedRejectedCampaign:Campaign = new Campaign( rejectedCampaignId, rejectedCampaignName );
        expectedRejectedCampaign.isSelected = false;
        const expectedRejectedCampaigns: Campaign[] = [ expectedRejectedCampaign ];

        const keyword = '';
        const selectedCampaignCategories = [];
        const selectedCampaignTypes = [];
        const selectedCountries = [];

        underTest.keyword = keyword;
        underTest.selectedCampaignCategories = selectedCampaignCategories;
        underTest.selectedCampaignTypes = selectedCampaignTypes;
        underTest.selectedCountries = selectedCountries;

        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockCampaignService, 'listFastestGrowingCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( mockCampaignService, 'listTopCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( mockCampaignService, 'listPausedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( mockCampaignService, 'listTerminatedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( mockCampaignService, 'listAffiliatedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( mockCampaignService, 'listFeaturedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( mockCampaignService, 'listRejectedCampaigns' ).and.returnValue( Observable.of( rejectedCampaigns ) );
        spyOn( mockCampaignService, 'listUnaffiliatedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( underTest, 'setCurrency' ).and.stub();
        spyOn( underTest, 'createCampaignTabItems' ).and.stub();
        spyOn( underTest, 'initializeCampaigns' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.listFastestGrowingCampaigns ).toHaveBeenCalledWith( currentSiteId );
        expect( mockCampaignService.listTopCampaigns ).toHaveBeenCalledWith( currentSiteId );
        expect( mockCampaignService.listPausedCampaigns ).toHaveBeenCalledWith( currentSiteId );
        expect( mockCampaignService.listFeaturedCampaigns ).toHaveBeenCalledWith( currentSiteId );
        expect( mockCampaignService.listTerminatedCampaigns ).toHaveBeenCalledWith( currentSiteId );
        expect( mockCampaignService.listAffiliatedCampaigns ).toHaveBeenCalledWith( currentSiteId, keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries );
        expect( mockCampaignService.listRejectedCampaigns ).toHaveBeenCalledWith( currentSiteId, keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries );
        expect( mockCampaignService.listUnaffiliatedCampaigns ).toHaveBeenCalledWith( currentSiteId, keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( false );
        expect( underTest.rejectedCampaigns ).toEqual( expectedRejectedCampaigns );
    });

    it( 'Method ngOnInit SHOULD set true on failed WHEN error occurred', () => {
        // given
        const currentSiteId: number = 2;
        const error = new Error();
        const campaignId = 15;
        const campaignName = "Test campaign";
        const expectedCampaigns: Campaign[] = [new Campaign( campaignId, campaignName )];

        const keyword = '';
        const selectedCampaignCategories = [];
        const selectedCampaignTypes = [];
        const selectedCountries = [];

        underTest.keyword = keyword;
        underTest.selectedCampaignCategories = selectedCampaignCategories;
        underTest.selectedCampaignTypes = selectedCampaignTypes;
        underTest.selectedCountries = selectedCountries;

        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockCampaignService, 'listFastestGrowingCampaigns' ).and.returnValue( Observable.throw( error )  );
        spyOn( mockCampaignService, 'listTopCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( mockCampaignService, 'listPausedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( mockCampaignService, 'listTerminatedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( mockCampaignService, 'listFeaturedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( mockCampaignService, 'listAffiliatedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( mockCampaignService, 'listRejectedCampaigns' ).and.returnValue( Observable.of( rejectedCampaigns ) );
        spyOn( mockCampaignService, 'listUnaffiliatedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( underTest, 'setCurrency' ).and.stub();
        spyOn( underTest, 'createCampaignTabItems' ).and.stub();
        spyOn( underTest, 'initializeCampaigns' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.listFastestGrowingCampaigns ).toHaveBeenCalledWith( currentSiteId );
        expect( mockCampaignService.listTopCampaigns ).toHaveBeenCalledWith( currentSiteId );
        expect( mockCampaignService.listPausedCampaigns ).toHaveBeenCalledWith( currentSiteId );
        expect( mockCampaignService.listFeaturedCampaigns ).toHaveBeenCalledWith( currentSiteId );
        expect( mockCampaignService.listTerminatedCampaigns ).toHaveBeenCalledWith( currentSiteId );
        expect( mockCampaignService.listAffiliatedCampaigns ).toHaveBeenCalledWith( currentSiteId, keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries );
        expect( mockCampaignService.listRejectedCampaigns ).toHaveBeenCalledWith( currentSiteId, keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries );
        expect( mockCampaignService.listUnaffiliatedCampaigns ).toHaveBeenCalledWith( currentSiteId, keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries );
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    });
});
