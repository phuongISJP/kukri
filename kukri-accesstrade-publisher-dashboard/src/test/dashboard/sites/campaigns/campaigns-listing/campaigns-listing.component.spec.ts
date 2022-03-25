import { TestBed, inject } from '@angular/core/testing';
import { TranslateService } from '@ngx-translate/core';
import { Observable, of, throwError } from 'rxjs';
import { CampaignService, SiteService, CampaignTabService, PublisherAccountService, GoogleChartsService } from 'src/app';
import { CampaignsListingComponent } from 'src/app/dashboard/sites/campaigns/campaigns-listing/campaigns-listing.component';
import { LocalStorageService } from 'src/app/shared/services/common/local-storage.service';
import { Campaign, Item } from 'src/app';
import { ActivatedRoute, Router, Params } from '@angular/router';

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

    listAppliedCampaigns( siteId: number, keyword: string, selectedCategories: Item[],
            selectedCampaignTypes: Item[], selectedCountries: Item[] ): Observable<Campaign[]> {
        return null;
    }

    applyCampaignsAndGetResponseStatus( siteId: number, campaignIds: number[] ): Observable<number> {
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

class MockGoogleChartsService {
  isSmartPhoneWidth() {
  }
}

class MockRouter {
}

class MockActivatedRoute {
    params: Observable<Params> = null;
};

describe('CampaignsListingComponent', () => {
  let underTest: CampaignsListingComponent;

  const mockCampaignService = new MockCampaignService();
  const mockSiteService = new MockSiteService();
  const mockCampaignTabService = new MockCampaignTabService();
  const mockLocalStorageService = new MockLocalStorageService();
  const mockPublisherAccountService = new MockPublisherAccountService();
  const mockGoogleChartsService = new MockGoogleChartsService();

  const rejectedCampaignId: number = 66;
  const rejectedCampaignName: string = "Test campaign 66";
  const rejectedCampaigns: Campaign[] = [ new Campaign( rejectedCampaignId, rejectedCampaignName ) ];
  const appliedCampaignId: number = 77;
  const appliedCampaignName: string = "Test campaign 77";
  const appliedCampaigns: Campaign[] = [ new Campaign( appliedCampaignId, appliedCampaignName ) ];

  const keyword: string = '';
  const selectedCampaignCategories = [];
  const selectedCampaignTypes = [];
  const selectedCountries = [];

  const mockRouter = new MockRouter();
  let mockActivatedRoute = new MockActivatedRoute();

  beforeEach(() => {
      mockActivatedRoute = {
          'params': Observable.from( [{ 'tab': "Available" }] )
      };
    TestBed.configureTestingModule({
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: CampaignService, useValue: mockCampaignService },
        { provide: SiteService, useValue: mockSiteService },
        { provide: GoogleChartsService, useValue: mockGoogleChartsService },
        { provide: CampaignTabService, useValue: mockCampaignTabService },
        { provide: LocalStorageService, useValue: mockLocalStorageService },
        { provide: PublisherAccountService, useValue: mockPublisherAccountService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute }
      ]
    });
  });

  beforeEach( inject( [Router, CampaignService, SiteService, GoogleChartsService, CampaignTabService, LocalStorageService, PublisherAccountService, ActivatedRoute],
      ( router: Router,
          campaignService: CampaignService,
          siteService: SiteService,
          googleChartsService: GoogleChartsService,
          campaignTabService: CampaignTabService,
          localStorageService: LocalStorageService,
          publisherAccountService: PublisherAccountService,
          activatedRoute: ActivatedRoute) => {
          underTest = new CampaignsListingComponent(
              router,
              campaignService,
              siteService,
              googleChartsService,
              campaignTabService,
              localStorageService,
              publisherAccountService,
              activatedRoute);
    }));

  it( 'Method ngOnInit SHOULD call correct methods and set values WHEN API call is successful', () => {
      // given
      const currentSiteId: number = 2;
      const campaignId = 15;
      const campaignName = "Test campaign";
      const expectedCampaigns: Campaign[] = [ new Campaign( campaignId, campaignName ) ];
      const expectedRejectedCampaign:Campaign = new Campaign( rejectedCampaignId, rejectedCampaignName );
      expectedRejectedCampaign.isSelected = false;
      const expectedRejectedCampaigns: Campaign[] = [ expectedRejectedCampaign ];
      const expectedAppliedCampaign:Campaign = new Campaign( appliedCampaignId, appliedCampaignName );
      expectedAppliedCampaign.isSelected = false;
      const expectedAppliedCampaigns: Campaign[] = [ expectedAppliedCampaign ];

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
      spyOn( mockCampaignService, 'listAppliedCampaigns' ).and.returnValue( Observable.of( appliedCampaigns ) );
      spyOn( mockGoogleChartsService, 'isSmartPhoneWidth' ).and.returnValue( Observable.of( true ) );
      spyOn( underTest, 'updateTab' ).and.stub();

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
      expect( mockCampaignService.listAppliedCampaigns ).toHaveBeenCalledWith( currentSiteId, keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries );
      expect( underTest.isLoading ).toBe( false );
      expect( underTest.isFailed ).toBe( false );
      expect( underTest.rejectedCampaigns ).toEqual( expectedRejectedCampaigns );
      expect( underTest.appliedCampaigns ).toEqual( expectedAppliedCampaigns );
      expect( underTest.isSearchingConditionExpanded ).toBeFalsy();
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
      spyOn( mockCampaignService, 'listAffiliatedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
      spyOn( mockCampaignService, 'listFeaturedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
      spyOn( mockCampaignService, 'listRejectedCampaigns' ).and.returnValue( Observable.of( rejectedCampaigns ) );
      spyOn( mockCampaignService, 'listUnaffiliatedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
      spyOn( mockCampaignService, 'listAppliedCampaigns' ).and.returnValue( Observable.of( appliedCampaigns ) );
      spyOn( mockGoogleChartsService, 'isSmartPhoneWidth' ).and.returnValue( Observable.of( true ) );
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
      expect( mockCampaignService.listTerminatedCampaigns ).toHaveBeenCalledWith( currentSiteId );
      expect( mockCampaignService.listFeaturedCampaigns ).toHaveBeenCalledWith( currentSiteId );
      expect( mockCampaignService.listAffiliatedCampaigns ).toHaveBeenCalledWith( currentSiteId, keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries );
      expect( mockCampaignService.listRejectedCampaigns ).toHaveBeenCalledWith( currentSiteId, keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries );
      expect( mockCampaignService.listUnaffiliatedCampaigns ).toHaveBeenCalledWith( currentSiteId, keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries );
      expect( mockCampaignService.listAppliedCampaigns ).toHaveBeenCalledWith( currentSiteId, keyword, selectedCampaignCategories, selectedCampaignTypes, selectedCountries );
      expect( underTest.isLoading ).toBe( false );
      expect( underTest.isFailed ).toBe( true );
      expect( underTest.isSearchingConditionExpanded ).toBeFalsy();
  });

  it( 'Method confirmApplications SHOULD set correct data and call setPopupConfiguration method WHEN called', () => {
    // given
    underTest.selectedCampaigns = { "123": true, "456": true, "789": true };
    spyOn( underTest, 'setPopupConfiguration' ).and.stub();

    // when
    underTest.confirmApplications();

    // then
    expect( underTest.applyingCampaignIds ).not.toBeNull();
    expect( underTest.applyingCampaignIds.length ).toBe( 3 );
    expect( underTest.applyingCampaignIds[0] ).toBe( 123 );
    expect( underTest.applyingCampaignIds[1] ).toBe( 456 );
    expect( underTest.applyingCampaignIds[2] ).toBe( 789 );
    expect( underTest.setPopupConfiguration ).toHaveBeenCalled();
  });

  it( 'Method confirmApplication SHOULD set correct data and call setPopupConfiguration method WHEN called', () => {
      // given
      const campaignId: number = 222;
      spyOn( underTest, 'setPopupConfiguration' ).and.stub();

      // when
      underTest.confirmApplication( campaignId );

      // then
      expect( underTest.applyingCampaignIds ).not.toBeNull();
      expect( underTest.applyingCampaignIds.length ).toBe( 1 );
      expect( underTest.applyingCampaignIds[0] ).toBe( 222 );
      expect( underTest.setPopupConfiguration ).toHaveBeenCalled();
    });

  it( 'Method setPopupConfiguration SHOULD set correct data and call setPopupConfiguration method WHEN called', () => {
    // given
    underTest.isVisibleConfirmPopup = false;

    // when
    underTest.setPopupConfiguration();

    // then
    expect( underTest.popupConfiguration.title ).toBe( 'Confirmation' );
    expect( underTest.popupConfiguration.actionCancellationButtonName ).toBe( 'No' );
    expect( underTest.popupConfiguration.actionConfirmationButtonName ).toBe( 'Yes' );
    expect( underTest.popupConfiguration.isActionConfirmationButtonLeft ).toBeTruthy();
    expect( underTest.popupConfiguration.messageWithInnerHtml ).toBe(
            'I have read and accepted all <br/>'
            + 'promoting conditions of the selected <br/>'
            + 'campaigns. <br/>');
    expect( underTest.isVisibleConfirmPopup ).toBeTruthy();
  });

  it( 'Method confirmPopup SHOULD call applyCampaigns method WHEN isConfirmedApplication is true', () => {
      // given
      const applyingCampginIds: number[] = [ 222 ];
      underTest.applyingCampaignIds = applyingCampginIds;
      spyOn( underTest, 'applyCampaigns' ).and.stub();

      // when
      underTest.confirmPopup( true );

      // then
      expect( underTest.applyCampaigns ).toHaveBeenCalled();
      expect( underTest.applyingCampaignIds ).toBe( applyingCampginIds );
    });

  it( 'Method confirmPopup SHOULD not call applyCampaigns method and set correct data WHEN isConfirmedApplication is false', () => {
      // given
      const applyingCampginIds: number[] = [ 222 ];
      underTest.applyingCampaignIds = applyingCampginIds;
      spyOn( underTest, 'applyCampaigns' ).and.stub();

      // when
      underTest.confirmPopup( false );

      // then
      expect( underTest.applyCampaigns ).not.toHaveBeenCalled();
      expect( underTest.applyingCampaignIds.length ).toBe( 0 );
      expect( underTest.isVisibleConfirmPopup ).toBeFalsy();
  });

  it( 'Method applyCampaigns SHOULD set correct data and call ngOnInit method WHEN applying campaigns is success', () => {
    // given
    const siteId = 9999;
    const applyingCampginIds: number[] = [ 222 ];
    const selectedCampaigns = { "2222": true };
    underTest.siteId = siteId;
    underTest.applyingCampaignIds = applyingCampginIds;
    underTest.selectedCampaigns = selectedCampaigns;
    underTest.countSelectedCampaign = 1;
    spyOn( mockCampaignService, 'applyCampaignsAndGetResponseStatus' ).and.returnValue( of( 200 ) );
    spyOn( underTest, 'ngOnInit' ).and.stub();

    // when
    underTest.applyCampaigns();

    // then
    expect( underTest.isVisibleConfirmPopup ).toBeFalsy();
    expect( underTest.selectedCampaigns ).toEqual( {} );
    expect( underTest.countSelectedCampaign ).toBe( 0 );
    expect( mockCampaignService.applyCampaignsAndGetResponseStatus ).toHaveBeenCalledWith( siteId, applyingCampginIds );
    expect( underTest.ngOnInit ).toHaveBeenCalled();
  });

  it( 'Method applyCampaigns SHOULD not set correct data and not call ngOnInit method WHEN occurred error', () => {
      // given
      const siteId = 9999;
      const applyingCampaignIds: number[] = [ 222 ];
      const selectedCampaigns = { "2222": true };
      underTest.siteId = siteId;
      underTest.applyingCampaignIds = applyingCampaignIds;
      underTest.selectedCampaigns = selectedCampaigns;
      underTest.countSelectedCampaign = 1;
      spyOn( mockCampaignService, 'applyCampaignsAndGetResponseStatus' ).and.returnValue( throwError( "" ) );
      spyOn( underTest, 'ngOnInit' ).and.stub();

      // when
      underTest.applyCampaigns();

      // then
      expect( underTest.isVisibleConfirmPopup ).toBeFalsy();
      expect( underTest.selectedCampaigns ).toBe( selectedCampaigns );
      expect( underTest.countSelectedCampaign ).toBe( 1 );
      expect( mockCampaignService.applyCampaignsAndGetResponseStatus ).toHaveBeenCalledWith( siteId, applyingCampaignIds );
      expect( underTest.ngOnInit ).not.toHaveBeenCalled();
    });
});
