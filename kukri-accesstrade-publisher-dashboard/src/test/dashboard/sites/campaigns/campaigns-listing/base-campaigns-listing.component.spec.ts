import { fakeAsync, inject, TestBed, tick } from '@angular/core/testing';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { ViewportScroller } from "@angular/common";
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import {
    BaseCampaignsListingComponent,
    Campaign, CampaignCount,
    CampaignService,
    CreativeService,
    Item,
    LocalStorageService,
    QuickLink,
    SiteService,
    TextLink
} from 'src/app';

class MockCampaignService {
    latestCampaigns: BehaviorSubject<any> = new BehaviorSubject<any>( [] );
    latestCampaigns$ = this.latestCampaigns.asObservable();
    applyCampaignsAndGetResponseStatus( siteId: number, campaignIds: number[] ): Observable<number> {
        return null;
    }

    countCampaignSummaries( siteId: number, campaignType: string ): Observable<any> {
        return null;
    }
}

class MockSiteService {
    getCurrentSiteId() { }
}

class MockRouter {
    navigate(): void { };
    createUrlTree(): void { };
}

export class MockActivatedRoute {
}

export class MockLocalStorageService {
}

export class MockCreativeService {
    getQuickLink( siteId: number, campaignId: number ): Observable<QuickLink> {
        return null;
    }

    listTextLinks( siteId: number, campaignId: number ): Observable<TextLink[]> {
        return null;
    }
}

describe('BaseCampaignsListingComponent', () => {
    let underTest: BaseCampaignsListingComponent;

    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockRouter = new MockRouter();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockCreativeService = new MockCreativeService();

    const currentSiteId: number = 2;
    const searchedKeyword = "keyword";
    const searchedCategories = "0|1";
    const searchedCampaignTypes = "CPA|CPL";
    const searchedCampaignApplications = "WEB_ONLY|MOBILE_APP_ONLY"
    const searchedCustomerCountries = "IDN|JPN";

    const campaignId = 15;
    const campaignName = "Test campaign";

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: Router, useValue: mockRouter },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
            ]
        });
    });

    beforeEach( inject( [CampaignService, SiteService, ActivatedRoute, Router, CreativeService, LocalStorageService, ViewportScroller],
        ( campaignService: CampaignService,
          siteService: SiteService,
          activatedRoute: ActivatedRoute,
          router: Router, creativeService: CreativeService, localStorageService: LocalStorageService,
          viewportScroller: ViewportScroller ) => {
            underTest = new BaseCampaignsListingComponent(
                campaignService,
                siteService,
                activatedRoute,
                router,
                creativeService, localStorageService, viewportScroller );
        }
    ) );

    it( 'Method ngOnInit SHOULD call correct methods and set values WHEN called', () => {
        // given
        let route = TestBed.get(ActivatedRoute);
        route.queryParams = Observable.from( [{
            'keyword': searchedKeyword,
            'categories': searchedCategories,
            'campaignTypes': searchedCampaignTypes,
            'campaignApplications': searchedCampaignApplications,
            'customerCountries': searchedCustomerCountries
        }] );

        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( underTest, 'loadCampaigns' ).and.stub();
        spyOn( underTest, 'countCampaignSummary' ).and.stub();
        spyOn( underTest, 'getLatestCampaigns' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.startIndex ).toBe( 0 );
        expect( underTest.campaigns.length ).toBe( 0 );
        expect( underTest.siteId ).toBe( currentSiteId );
        expect( underTest.keyword ).toBe( searchedKeyword );
        expect( underTest.selectedCampaignCategories ).toBe( searchedCategories );
        expect( underTest.selectedCampaignTypes ).toBe( searchedCampaignTypes );
        expect( underTest.selectedCampaignApplications ).toBe( searchedCampaignApplications );
        expect( underTest.selectedCountries ).toBe( searchedCustomerCountries );
        expect( underTest.selectedCampaigns ).toEqual( {} );
        expect( underTest.countSelectedCampaign ).toBe( 0 );
        expect( underTest.loadCampaigns ).toHaveBeenCalled();
        expect( underTest.countCampaignSummary ).toHaveBeenCalled();
        expect( underTest.getLatestCampaigns ).toHaveBeenCalled();
    });


    it('Method ngAfterViewChecked SHOULD set isFetchingMoreCampaigns to true and call loadCampaigns after 1 second if checkForceLoadCampaign and isForceLoadCampaign are true', fakeAsync(() => {
        // given
        spyOn(underTest, 'checkForceLoadCampaign').and.returnValue(true);
        underTest.isForceLoadCampaign = true;
        spyOn(underTest, 'loadCampaigns').and.stub();

        // when
        underTest.ngAfterViewChecked();

        // then
        expect(underTest.isFetchingMoreCampaigns).toBeTruthy();
        tick(1000);
        expect(underTest.loadCampaigns).toHaveBeenCalled();
        expect(underTest.isForceLoadCampaign).toBeFalsy();
    }));

    it('Method ngAfterViewChecked SHOULD not call loadCampaigns if checkForceLoadCampaign is false', fakeAsync(() => {
        // given
        spyOn(underTest, 'checkForceLoadCampaign').and.returnValue(false);
        underTest.isForceLoadCampaign = true;
        spyOn(underTest, 'loadCampaigns').and.stub();

        // when
        underTest.ngAfterViewChecked();

        // then
        expect(underTest.isFetchingMoreCampaigns).toBeFalsy();
        tick(1000);
        expect(underTest.loadCampaigns).not.toHaveBeenCalled();
        expect(underTest.isForceLoadCampaign).toBeTruthy();
    }));

    it('Method ngAfterViewChecked SHOULD not call loadCampaigns if isForceLoadCampaign is false', fakeAsync(() => {
        // given
        spyOn(underTest, 'checkForceLoadCampaign').and.returnValue(true);
        underTest.isForceLoadCampaign = false;
        spyOn(underTest, 'loadCampaigns').and.stub();

        // when
        underTest.ngAfterViewChecked();

        // then
        expect(underTest.isFetchingMoreCampaigns).toBeFalsy();
        tick(1000);
        expect(underTest.loadCampaigns).not.toHaveBeenCalled();
        expect(underTest.isForceLoadCampaign).toBeFalsy();
    }));

    it('Method getLatestCampaign SHOULD set correct latest campaigns list WHEN called', () => {
        // given
        const campaign1: Campaign = new Campaign(1, 'Campaign 1');
        const campaign2: Campaign = new Campaign(2, 'Campaign 2');
        const campaigns: Campaign[] = [campaign1, campaign2];
        mockCampaignService.latestCampaigns$ = of(campaigns);

        // when
        underTest.getLatestCampaigns();

        // then
        expect(underTest.latestCampaigns).toEqual(campaigns)
    });

    it('Method setLatestCampaigns SHOULD set isLatest correctly for each campaign WHEN called', () => {
        // given
        const campaign1: Campaign = new Campaign(1, 'Campaign 1');
        const campaign2: Campaign = new Campaign(2, 'Campaign 2');
        const campaign3: Campaign = new Campaign(3, 'Campaign 3');
        const campaigns: Campaign[] = [campaign1, campaign2, campaign3];
        underTest.latestCampaigns = [campaign1, campaign3];

        // when
        underTest.setLatestCampaigns(campaigns);

        // then
        expect(campaign1.isLatest).toBeTruthy();
        expect(campaign2.isLatest).toBeFalsy();
        expect(campaign3.isLatest).toBeTruthy();
    });

    it( 'Method countCampaignSummary SHOULD set correct values WHEN no error occur', () => {
        // given
        const campaignCount: CampaignCount = new CampaignCount(
            5
        );
        underTest.campaignType = 'featuredCampaignCount';
        spyOn(mockCampaignService, 'countCampaignSummaries').and.returnValue(of(campaignCount));
        underTest.totalCampaignCount = campaignCount[underTest.campaignType];
        // when
        underTest.countCampaignSummary();

        // then
        expect(underTest.totalCampaignCount).toEqual(5);
        expect(underTest.isCampaignNotExist).toEqual(false);
        expect(mockCampaignService.countCampaignSummaries).toHaveBeenCalledWith(
            underTest.siteId,
            underTest.keyword,
            underTest.selectedCampaignCategories,
            underTest.selectedCampaignTypes,
            underTest.selectedCampaignApplications,
            underTest.selectedCountries
        );
    });

    it( 'Method countSelectedCheckBox SHOULD set correct values WHEN displayCheckbox is true', () => {
        // given
        const campaign: Campaign = new Campaign( campaignId, campaignName );
    
        spyOn( underTest, 'displayCheckbox' ).and.returnValue( true );

        // when
        underTest.countSelectedCheckBox( campaign );

        // then
        expect( underTest.selectedCampaigns[campaignId] ).toBeTruthy();
        expect( underTest.countSelectedCampaign ).toBe( 1 );
    });

    it( 'Method countSelectedCheckBox SHOULD set correct values WHEN displayCheckbox is false', () => {
        // given
        const campaign: Campaign = new Campaign( campaignId, campaignName );
    
        spyOn( underTest, 'displayCheckbox' ).and.returnValue( false );

        // when
        underTest.countSelectedCheckBox( campaign );

        // then
        expect( underTest.selectedCampaigns[campaignId] ).toBeFalsy();
        expect( underTest.countSelectedCampaign ).toBe( 0 );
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
        expect( underTest.popupConfiguration.isActionConfirmationButtonLeft ).toBeFalsy();
        expect( underTest.popupConfiguration.message ).toBe(
            'I have read and accepted all promoting conditions of the selected campaigns' );
        expect( underTest.isVisibleConfirmPopup ).toBeTruthy();
    });

    it( 'Method confirmPopup SHOULD call applyCampaigns method WHEN isConfirmedApplication is true', () => {
        // given
        const applyingCampginIds: number[] = [222];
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
        const applyingCampginIds: number[] = [222];
        underTest.applyingCampaignIds = applyingCampginIds;
        spyOn( underTest, 'applyCampaigns' ).and.stub();

        // when
        underTest.confirmPopup( false );

        // then
        expect( underTest.applyCampaigns ).not.toHaveBeenCalled();
        expect( underTest.applyingCampaignIds.length ).toBe( 0 );
        expect( underTest.isVisibleConfirmPopup ).toBeFalsy();
    });

    it( 'Method applyCampaigns SHOULD set correct data WHEN applying campaigns is success', () => {
        // given
        const siteId = 9999;
        const applyingCampaignIds: number[] = [222];
        underTest.siteId = siteId;
        underTest.applyingCampaignIds = applyingCampaignIds;
        underTest.countSelectedCampaign = 1;
        spyOn( mockCampaignService, 'applyCampaignsAndGetResponseStatus' ).and.returnValue( of( 200 ) );
        spyOn( mockRouter, 'navigate' ).and.returnValue(Promise.resolve(true));
        spyOn( underTest, 'ngOnInit' ).and.stub();

        // when
        underTest.applyCampaigns();

        // then
        expect( underTest.isVisibleConfirmPopup ).toBeFalsy();
        expect( mockCampaignService.applyCampaignsAndGetResponseStatus ).toHaveBeenCalledWith( siteId, applyingCampaignIds );
        expect( underTest.ngOnInit ).not.toHaveBeenCalled();
        expect( mockRouter.navigate ).toHaveBeenCalled();
    } );

    it( 'Method applyCampaigns SHOULD not set correct data and not call ngOnInit method WHEN occurred error', () => {
        // given
        const siteId = 9999;
        const applyingCampaignIds: number[] = [222];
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

    it( 'Method getAffiliationLinks SHOULD set correct data WHEN api call is successful', () => {
        // given
        const affiliateLink = "affiliateLink";
        const quickLink: QuickLink = new QuickLink( affiliateLink );
        spyOn( mockCreativeService, 'getQuickLink' ).and.returnValue( of( quickLink ) );
        spyOn( underTest, 'getTextLinks' ).and.stub();

        // when
        underTest.getAffiliationLinks( campaignId, campaignName );

        // then
        expect( underTest.campaignId ).toBe( campaignId );
        expect( underTest.campaignName ).toBe( campaignName );
        expect( underTest.quickLink ).toBe( quickLink );
        expect( underTest.isLoading ).toBeTruthy();
        expect( underTest.getTextLinks ).toHaveBeenCalledWith( campaignId );
    });

    it( 'Method getAffiliationLinks SHOULD not set data WHEN api call is not successful', () => {
        // given
        spyOn( mockCreativeService, 'getQuickLink' ).and.returnValue( throwError( "" ) );
        spyOn( underTest, 'getTextLinks' ).and.stub();
        underTest.quickLink = new QuickLink();

        // when
        underTest.getAffiliationLinks( campaignId, campaignName );

        // then
        expect( underTest.isVisibleAffiliationLinkUrls ).toBeFalsy();
        expect( underTest.campaignId ).toBe(campaignId);
        expect( underTest.campaignName ).toBe(campaignName);
        expect( underTest.quickLink ).toEqual(new QuickLink());
        expect( underTest.isLoading ).toBeTruthy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.getTextLinks ).toHaveBeenCalledWith( campaignId );
    });

    it( 'Method getTextLinks SHOULD set data WHEN api call is successful', () => {
        // given
        const affiliateLink = "affiliateLink";
        const textLink: TextLink = new TextLink();
        textLink.affiliateLink = affiliateLink;
        underTest.textLinks = [textLink];
        underTest.quickLink = new QuickLink();
        underTest.quickLink.affiliateLink = affiliateLink;
        const textLinks: TextLink[] = [textLink];
        spyOn( mockCreativeService, 'listTextLinks' ).and.returnValue( of( textLinks ) );

        // when
        underTest.getTextLinks( campaignId );

        // then
        expect( underTest.isVisibleAffiliationLinkUrls ).toBeTruthy();
        expect( underTest.textLinks ).toBe(textLinks);
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
    });

    it( 'Method getTextLinks SHOULD not set data WHEN api call is not successful', () => {
        // given
        spyOn( mockCreativeService, 'listTextLinks' ).and.returnValue( throwError( "" ) );

        // when
        underTest.getTextLinks( campaignId );

        // then
        expect( underTest.isVisibleAffiliationLinkUrls ).toBeFalsy();
        expect( underTest.textLinks ).toBeUndefined();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
    });

    it( 'Method getTextLinks SHOULD not open Affiliate Links popup and redirect to campaign details page WHEN called', () => {
        // given
        underTest.quickLink = new QuickLink();
        const textLinks: TextLink[] = [];
        underTest.textLinks = textLinks;
        const redirectUrl = '/#/dashboard/sites/campaigns/details/' + campaignId + '/affiliated';
        spyOn( mockCreativeService, 'listTextLinks' ).and.returnValue( of( textLinks ) );
        spyOn( mockRouter, 'createUrlTree' ).and.returnValue( redirectUrl );
        spyOn( window, 'open' ).and.callThrough();

        // when
        underTest.getTextLinks( campaignId );

        // then
        expect( mockRouter.createUrlTree ).toHaveBeenCalledWith( [redirectUrl], { queryParams: { tabIndex: 1 } }  );
        expect( mockCreativeService.listTextLinks ).toHaveBeenCalledWith( underTest.siteId, campaignId );
        expect( underTest.isVisibleAffiliationLinkUrls ).toBeFalsy();
        expect( window.open ).toHaveBeenCalledWith( redirectUrl, '_blank' );
    } );

    it('Method deleteSelector SHOULD delete selectedCampaignTypes correctly WHEN given selectedCampaignTypes data', () => {
        // given
        underTest.keyword = 'keyword';
        underTest.selectedCampaignCategories = '27|28|29';
        underTest.selectedCampaignTypes = 'CPC';
        underTest.selectedCampaignApplications = 'WEB_ONLY';
        underTest.selectedCountries = 'IDN';
        spyOn(underTest, 'navigate').and.stub();
        const queryParams: Params = {keyword: 'keyword', categories: '27|28|29',
                campaignTypes: '', campaignApplications: 'WEB_ONLY',
                customerCountries: 'IDN'};

        // when
        underTest.deleteSelector( new Item('', 'CPC') );

        // then
        expect( underTest.navigate ).toHaveBeenCalledWith( queryParams );
    });

    it('Method deleteSelector SHOULD delete selectedCampaignCategories correctly WHEN given selectedCampaignCategories data', () => {
        // given
        underTest.keyword = 'keyword';
        underTest.selectedCampaignCategories = '27|28|29';
        underTest.selectedCampaignTypes = 'CPC';
        underTest.selectedCampaignApplications = 'WEB_ONLY';
        underTest.selectedCountries = 'IDN';
        spyOn(underTest, 'navigate').and.stub();
        const queryParams: Params = { keyword: 'keyword', categories: '27|29',
                campaignTypes: 'CPC', campaignApplications: 'WEB_ONLY',
                customerCountries: 'IDN' };

        // when
        underTest.deleteSelector( new Item('', '28') );

        // then
        expect( underTest.navigate ).toHaveBeenCalledWith( queryParams );
    });

    it('Method deleteSelector SHOULD delete selectedCampaignApplication correctly WHEN given selectedCampaignApplication data', () => {
        // given
        underTest.keyword = 'keyword';
        underTest.selectedCampaignCategories = '27|28|29';
        underTest.selectedCampaignTypes = 'CPC';
        underTest.selectedCampaignApplications = 'WEB_ONLY';
        underTest.selectedCountries = 'IDN|VND';
        spyOn(underTest, 'navigate').and.stub();
        const queryParams: Params = { keyword: 'keyword', categories: '27|28|29',
                campaignTypes: 'CPC', campaignApplications: '',
                customerCountries: 'IDN|VND' };

        // when
        underTest.deleteSelector( new Item('', 'WEB_ONLY') );

        // then
        expect( underTest.navigate ).toHaveBeenCalledWith( queryParams );
    });

    it('Method deleteSelector SHOULD delete selectedCountries correctly WHEN given selectedCountries data', () => {
        // given
        underTest.keyword = 'keyword';
        underTest.selectedCampaignCategories = '27|28|29';
        underTest.selectedCampaignTypes = 'CPC';
        underTest.selectedCampaignApplications = 'WEB_ONLY';
        underTest.selectedCountries = 'IDN|VND';
        spyOn(underTest, 'navigate').and.stub();
        const queryParams: Params = { keyword: 'keyword', categories: '27|28|29',
                campaignTypes: 'CPC', campaignApplications: 'WEB_ONLY',
                customerCountries: 'IDN' };

        // when
        underTest.deleteSelector( new Item('', 'VND') );

        // then
        expect( underTest.navigate ).toHaveBeenCalledWith( queryParams );
    });

    it('Method removeDuplicateData SHOULD return correctly WHEN called', () => {
        // given
        const campaign = new Campaign(12,'abc');
        const campaigns: Campaign [] = [campaign, campaign];

        // when
        const actual = underTest.removeDuplicateData( campaigns );

        // then
        expect( actual.length ).toEqual(1);
        expect( actual).toEqual([campaign]);
    });

    it( 'Method checkForceLoadCampaign SHOULD return true WHEN window.innerWidth is greater than 1920 and campaigns are still available', () => {
        // given
        spyOnProperty( window, 'innerWidth', 'get' ).and.returnValue( 1921 );
        spyOn( underTest, 'isCampaignStillAvailable' ).and.returnValue( true );

        // when
        const result = underTest.checkForceLoadCampaign();

        // then
        expect( result ).toBeTruthy();
    } );

    it('Method checkForceLoadCampaign SHOULD return false WHEN window.innerWidth is less than 1920 and campaigns are still available', () => {
        // given
        spyOnProperty(window, 'innerWidth').and.returnValue(1000);
        spyOn(underTest, 'isCampaignStillAvailable').and.returnValue(true);

        // when
        const result = underTest.checkForceLoadCampaign();

        // then
        expect(result).toBeFalsy();
    });

    it( 'Method checkForceLoadCampaign SHOULD return false WHEN campaigns are not available', () => {
        // given
        spyOnProperty(window, 'innerWidth').and.returnValue(1000);
        spyOn(underTest, 'isCampaignStillAvailable').and.returnValue(true);

        // when
        const result = underTest.checkForceLoadCampaign();

        // then
        expect( result ).toBeFalsy();
    } );
});
