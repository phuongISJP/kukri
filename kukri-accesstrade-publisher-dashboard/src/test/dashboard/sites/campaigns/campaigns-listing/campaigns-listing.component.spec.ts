import { TestBed, inject } from '@angular/core/testing';
import { TranslateService } from '@ngx-translate/core';
import { Observable, of, throwError } from 'rxjs';
import { CampaignService, SiteService, CampaignTabService, PublisherAccountService, GoogleChartsService, CategoryService } from 'src/app';
import { CampaignsListingComponent } from 'src/app/dashboard/sites/campaigns/campaigns-listing/campaigns-listing.component';
import { LocalStorageService } from 'src/app/shared/services/common/local-storage.service';
import { Campaign, Item, ItemGroup, campaignTabName } from 'src/app';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { ItemValuesPipe } from '../../../../../app/shared/pipes';
import {
    CampaignCount
} from '../../../../../app/shared/models';
import {
    campaignTypes
} from '../../../../../app/shared/constants';

class MockCampaignService {
    findCustomerCountries(): Observable<ItemGroup[]> {
        return null;
    }

    countCampaignSummaries( siteId: number, keyword: string, selectedCategories: string,
            selectedCampaignTypes: string, selectedCountries: string ): Observable<CampaignCount> {
        return null;
    }
}

class MockPublisherAccountService {
}

class MockLocalStorageService {
}

class MockSiteService {
    getCurrentSiteId() { }
}

class MockCampaignTabService {
}

class MockGoogleChartsService {
    isSmartPhoneWidth() { }
}

class MockCategoryService {
    getCategories(): Observable<any> {
        return null;
    }
}

class MockRouter {
    navigate(): void { };
}

export class MockActivatedRoute {
    queryParams = { };
    params: Observable<Params> = null;
}

class MockItemValuesPipe {
    transform( items: Item[], separator: string ): string {
        return "";
    }
}

describe('CampaignsListingComponent', () => {
  let underTest: CampaignsListingComponent;

  const mockCampaignService = new MockCampaignService();
  const mockSiteService = new MockSiteService();
  const mockCampaignTabService = new MockCampaignTabService();
  const mockLocalStorageService = new MockLocalStorageService();
  const mockPublisherAccountService = new MockPublisherAccountService();
  const mockGoogleChartsService = new MockGoogleChartsService();
  const mockCategoryService = new MockCategoryService();
  const mockRouter = new MockRouter();
  const mockActivatedRoute = new MockActivatedRoute();
  const mockItemValuesPipe = new ItemValuesPipe();

  const searchedKeyword = "keyword";
  const searchedCategories = "0|1";
  const searchedCampaignTypes = "CPA|CPL";
  const searchedCustomerCountries = "IDN|JPN";

  const currentSiteId: number = 2;
  const campaignCategories: ItemGroup[] = [new ItemGroup( 'AUTOMOTIVE', 26 )];
  const customerCountries: ItemGroup[] = [new ItemGroup( 'Indonesia', 'IDN' )];
  const campaignCount: CampaignCount = new CampaignCount( 1, 2, 3, 4, 5, 6, 7, 8, 9 );

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: CampaignService, useValue: mockCampaignService },
        { provide: SiteService, useValue: mockSiteService },
        { provide: GoogleChartsService, useValue: mockGoogleChartsService },
        { provide: CampaignTabService, useValue: mockCampaignTabService },
        { provide: LocalStorageService, useValue: mockLocalStorageService },
        { provide: PublisherAccountService, useValue: mockPublisherAccountService },
        { provide: CategoryService, useValue: mockCategoryService },
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: ItemValuesPipe, useValue: mockItemValuesPipe }
      ]
    });
  });

  beforeEach( inject( [CampaignService, SiteService, GoogleChartsService, CampaignTabService, LocalStorageService, PublisherAccountService, CategoryService, Router, ActivatedRoute, ItemValuesPipe],
      ( campaignService: CampaignService,
          siteService: SiteService,
          googleChartsService: GoogleChartsService,
          campaignTabService: CampaignTabService,
          localStorageService: LocalStorageService,
          publisherAccountService: PublisherAccountService,
          categoryService: CategoryService,
          router: Router,
          activatedRoute: ActivatedRoute,
          itemValuesPipe: ItemValuesPipe ) => {
          underTest = new CampaignsListingComponent(
              campaignService,
              siteService,
              googleChartsService,
              campaignTabService,
              localStorageService,
              publisherAccountService,
              categoryService,
              router,
              activatedRoute,
              itemValuesPipe );
    }));

  it( 'Method ngOnInit SHOULD call correct methods and set values WHEN API call is successful', () => {
      // given
      let route = TestBed.get(ActivatedRoute);
      route.queryParams = Observable.from( [{
          'keyword': searchedKeyword,
          'categories': searchedCategories,
          'campaignTypes': searchedCampaignTypes,
          'customerCountries': searchedCustomerCountries
      }] );

      underTest.searchedKeyword = searchedKeyword;
      underTest.searchedCampaignCategories = searchedCategories;
      underTest.searchedCampaignTypes = searchedCampaignTypes;
      underTest.searchedCountries = searchedCustomerCountries;
  
      spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
      spyOn( mockGoogleChartsService, 'isSmartPhoneWidth' ).and.returnValue( Observable.of( true ) );
      spyOn( underTest, 'setCurrency' ).and.stub();
      spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( campaignCategories ) );
      spyOn( mockCampaignService, 'findCustomerCountries' ).and.returnValue( Observable.of( customerCountries ) );
      spyOn( underTest, 'getCurrentTab' ).and.returnValue( campaignTabName.recommended );
      spyOn( mockCampaignService, 'countCampaignSummaries' ).and.returnValue( Observable.of( campaignCount ) );
      spyOn( underTest, 'createCampaignTabItems' ).and.stub();
      spyOn( underTest, 'setCurrentTabCount' ).and.stub();
      spyOn( underTest, 'updateTab' ).and.stub();

      // when
      underTest.ngOnInit();

      // then
      expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
      expect( underTest.campaignCategories ).toBe( campaignCategories );
      expect( underTest.campaignTypes ).toBe( campaignTypes );
      expect( underTest.countries ).toBe( customerCountries );
      expect( underTest.selectedTabName ).toBe( campaignTabName.recommended );
      expect( underTest.keyword ).toEqual( searchedKeyword );
      expect( underTest.selectedCampaignCategories ).toEqual( [new Item( '', '0' ), new Item( '', '1' )] );
      expect( underTest.selectedCampaignTypes ).toEqual( [new Item( '', 'CPA' ), new Item( '', 'CPL' )] );
      expect( underTest.selectedCountries ).toEqual( [new Item( '', 'IDN' ), new Item( '', 'JPN' )] );
      expect( mockCampaignService.countCampaignSummaries ).toHaveBeenCalledWith( currentSiteId, searchedKeyword, searchedCategories, searchedCampaignTypes, searchedCustomerCountries );
      expect( underTest.campaignCount ).toBe( campaignCount );

      expect( underTest.isLoading ).toBeFalsy();
      expect( underTest.isFailed ).toBeFalsy();
      expect( underTest.isSearchingConditionExpanded ).toBeFalsy();
  });

  it( 'Method ngOnInit SHOULD set true on failed WHEN error occurred', () => {
      // given
      const error = new Error();

      let route = TestBed.get(ActivatedRoute);
      route.queryParams = Observable.from( [{
          'keyword': searchedKeyword,
          'categories': searchedCategories,
          'campaignTypes': searchedCampaignTypes,
          'customerCountries': searchedCustomerCountries
      }] );

      underTest.searchedKeyword = searchedKeyword;
      underTest.searchedCampaignCategories = searchedCategories;
      underTest.searchedCampaignTypes = searchedCampaignTypes;
      underTest.searchedCountries = searchedCustomerCountries;
  
      spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
      spyOn( mockGoogleChartsService, 'isSmartPhoneWidth' ).and.returnValue( Observable.of( true ) );
      spyOn( underTest, 'setCurrency' ).and.stub();
      spyOn( mockCategoryService, 'getCategories' ).and.returnValue( Observable.of( campaignCategories ) );
      spyOn( mockCampaignService, 'findCustomerCountries' ).and.returnValue( Observable.of( customerCountries ) );
      spyOn( underTest, 'getCurrentTab' ).and.returnValue( campaignTabName.recommended );
      spyOn( mockCampaignService, 'countCampaignSummaries' ).and.returnValue( Observable.throw( error ) );
      spyOn( underTest, 'createCampaignTabItems' ).and.stub();
      spyOn( underTest, 'setCurrentTabCount' ).and.stub();

      // when
      underTest.ngOnInit();

      // then
      expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
      expect( underTest.campaignCategories ).toBe( campaignCategories );
      expect( underTest.campaignTypes ).toBe( campaignTypes );
      expect( underTest.countries ).toBe( customerCountries );
      expect( underTest.selectedTabName ).toBe( campaignTabName.recommended );
      expect( underTest.keyword ).toEqual( searchedKeyword );
      expect( underTest.selectedCampaignCategories ).toEqual( [new Item( '', '0' ), new Item( '', '1' )] );
      expect( underTest.selectedCampaignTypes ).toEqual( [new Item( '', 'CPA' ), new Item( '', 'CPL' )] );
      expect( underTest.selectedCountries ).toEqual( [new Item( '', 'IDN' ), new Item( '', 'JPN' )] );
      expect( mockCampaignService.countCampaignSummaries ).toHaveBeenCalledWith( currentSiteId, searchedKeyword, searchedCategories, searchedCampaignTypes, searchedCustomerCountries );
      expect( underTest.createCampaignTabItems ).not.toHaveBeenCalled();
      expect( underTest.setCurrentTabCount ).not.toHaveBeenCalled();

      expect( underTest.isLoading ).toBeFalsy();
      expect( underTest.isFailed ).toBeTruthy();
      expect( underTest.isSearchingConditionExpanded ).toBeFalsy();
  });

  it( 'Method changeTab SHOULD set selectedTabName and call navigateCampaignTab method WHEN called', () => {
      // given
      spyOn( underTest, 'setCurrentTabCount' ).and.stub();
      spyOn( underTest, 'navigateCampaignTab' ).and.stub();

      // when
      underTest.changeTab( campaignTabName.recommended );

      // then
      expect( underTest.navigateCampaignTab ).toHaveBeenCalledWith( ['/dashboard/sites/campaigns/listing/recommended'] );
      expect( underTest.selectedTabName ).toBe( campaignTabName.recommended );
  });

  it( 'Method search SHOULD set searched fields and call navigateCampaignTab method WHEN called', () => {
      // given
      underTest.keyword = searchedKeyword;
      underTest.selectedCampaignCategories = [new Item( 'AUTOMOTIVE', '0' ), new Item( 'E-COMMERCE', '1' )];
      underTest.selectedCampaignTypes = [new Item( 'CPA', 'CPA' ), new Item( 'CPL', 'CPL' )];
      underTest.selectedCountries = [new Item( 'Indonesia', 'IDN' ), new Item( 'Japan', 'JPN' )];
      spyOn( underTest, 'navigateCampaignTab' ).and.stub();

      // when
      underTest.search();

      // then
      expect( underTest.navigateCampaignTab ).toHaveBeenCalledWith( [] );
      expect( underTest.searchedKeyword ).toBe( searchedKeyword );
      expect( underTest.searchedCampaignCategories ).toBe( searchedCategories );
      expect( underTest.searchedCampaignTypes ).toBe( searchedCampaignTypes );
      expect( underTest.searchedCountries ).toBe( searchedCustomerCountries );
  });
});
