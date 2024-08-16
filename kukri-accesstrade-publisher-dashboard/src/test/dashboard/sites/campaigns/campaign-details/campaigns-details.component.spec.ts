import {inject, TestBed} from '@angular/core/testing';
import {ActivatedRoute, Router} from '@angular/router';
import {
    CampaignsDetailsComponent
} from 'src/app/dashboard/sites/campaigns/campaigns-details/campaigns-details.component';
import {
    Campaign,
    ItemGroup,
   ProductFeed, QuickLink,
    ShowCreative,
    SubId,
    SubIdGroup
} from 'src/app/shared/models';
import {
    AlertsService,
    CampaignService,
    CountryService,
    CreativeService, DeviceService, LocalizationService,
    LocalStorageService,
    PagesService,
    PublisherAccountService,
    ReferralService,
    SiteService
} from 'src/app/shared/services';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { ElementRef } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

class MockCampaignService {
    getCampaignDetails() {
        return null;
    }

    isEnabledInfluencerReferral( campaignId: number ) {
        return false;
    }

    applyCampaignsAndGetResponseStatus( siteId: number, campaignIds: number[] ) {
        return 0;
    }

    listUnaffiliatedCampaigns( siteId: number, keyword: string, selectedCategories: string,
                               selectedCampaignTypes: string, selectedCountries: string, startIndex: number = 0, size: number = 0 ) {
        return null;
    }
}

class MockCreativeService {
    selectedProductFeed: BehaviorSubject<ProductFeed> = new BehaviorSubject<ProductFeed>(null);
    selectedProductFeed$: Observable<ProductFeed> = this.selectedProductFeed.asObservable();

    listCreativeAvailabilities( siteId: number, campaignId: number ) {
        return null;
    }

    getQuickLink( siteId: number, campaignId: number ) {
        return null;
    }
}

class MockCountryService {
    getPublisherCountryCode(): Observable<string> {
        return null;
    }
}

class MockLocalStorageService {
    setItem(key: string, value: string) {
    }

    getStringItem(key: string): string | null {
        return null;
    }
}

class MockPublisherAccountService {
    getHashedPublisherId(): string {
        return null;
    }

    updateOnboardingStatus(onboardingStatus: string): boolean {
        return false;
    }
}

class MockSiteService {
    getCurrentSiteId() {
    };

    listSubIds(siteId: number): Observable<SubIdGroup> {
        return of( null );
    }
}

class MockActivatedRoute {
    params: Observable<any> = null;
    queryParams: Observable<any> = null;
};

class MockNgNavigatorShareService {
}

class MockRouter {
    navigate(): void {
    };
}

class MockReferralService {
    upsertReferral(): Observable<boolean> {
        return null;
    }
}

class MockPagesService {
    pageTitle: BehaviorSubject<any> = new BehaviorSubject<any>( null );
}

class MockDeviceService {
    isMobile: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
    isMobile$: Observable<boolean> = this.isMobile.asObservable();
}

class MockAlertService {
    showSuccess(): void {
        return undefined;
    }

    showError(): void {
        return undefined;
    }
}

class MockLocalizationService {
    localize(message: string): string {
        return '';
    }
}

class MockMatDialog {

}


describe('CampaignsDetailsComponent Test', () => {
    let underTest: CampaignsDetailsComponent;
    const mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockCreativeService = new MockCreativeService();
    const mockNgNavigatorShareService = new MockNgNavigatorShareService();
    const mockRouter = new MockRouter();
    const subIdGroups: SubIdGroup = new SubIdGroup();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockCountryService = new MockCountryService();
    const mockReferralService = new MockReferralService();
    const mockPagesService = new MockPagesService();
    const mockDeviceService = new MockDeviceService();
    const mockAlertService = new MockAlertService();
    const mockLocalizationService = new MockLocalizationService();
    const mockMatDialog = new MockMatDialog();

    const currentSiteId: number = 10;
    const subIds: SubId[] = [
        new SubId( 'name1', 'subId1' ),
        new SubId( 'name2', 'subId2' ),
    ];
    const subIdGroup: SubIdGroup = {
        subIds,
        baseTrackingUrl: 'baseTrackingUrl'
    };
    const referralCampaignId: number = 100;
    const campaignId: number = 123;
    const campaignName: string = 'campaignName';
    const categoryName: string = 'categoryName';
    const categoryValue: number = 11;
    const categoryValueCharacter: string = '11';
    const campaignCategories: ItemGroup[] = [new ItemGroup( categoryName, categoryValue )];
    const originListTab: string = 'originListTab';
    const selectedTabIndex: number = 2;
    const countryCode: string = 'ID';
    const hashedPublisherId: string = 'hashedPublisherId';
    const publisherInvitationLinkUrl: string = 'publisherInvitationLinkUrl';
    const campaign: Campaign = new Campaign( campaignId, campaignName );
    const error = new Error();
    const categories: ItemGroup[] = [];

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CreativeService, useValue: mockCreativeService },
                {
                    provide: NgNavigatorShareService,
                    useValue: mockNgNavigatorShareService
                },
                { provide: Router, useValue: mockRouter },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                {
                    provide: PublisherAccountService,
                    useValue: mockPublisherAccountService
                },
                { provide: CountryService, useValue: mockCountryService },
                { provide: ReferralService, useValue: mockReferralService },
                { provide: PagesService, useValue: mockPagesService },
                { provide: DeviceService, useValue: mockDeviceService },
                { provide: AlertsService, useValue: mockAlertService },
                { provide: LocalizationService, useValue: mockLocalizationService },
                { provide: MatDialog, useValue: mockMatDialog },
            ]
        });
    });

    beforeEach( inject( [ActivatedRoute,
            CampaignService,
            SiteService,
            CreativeService,
            NgNavigatorShareService,
            Router,
            LocalStorageService,
            PublisherAccountService,
            CountryService,
            ReferralService,
            PagesService,
            DeviceService,
            AlertsService,
            LocalizationService,
            MatDialog],
        ( activatedRoute: ActivatedRoute,
          campaignService: CampaignService,
          siteService: SiteService,
          creativeService: CreativeService,
          ngNavigatorShareService: NgNavigatorShareService,
          router: Router,
          localStorageService: LocalStorageService,
          publisherAccountService: PublisherAccountService,
          countryService: CountryService,
          referralService: ReferralService,
          pagesService: PagesService,
          deviceService: DeviceService,
          alertService: AlertsService,
          localizationService: LocalizationService,
          dialog: MatDialog,
        ) => {
            underTest = new CampaignsDetailsComponent(
                activatedRoute,
                campaignService,
                siteService,
                creativeService,
                ngNavigatorShareService,
                router,
                localStorageService,
                publisherAccountService,
                countryService,
                referralService,
                pagesService,
                deviceService,
                alertService,
                localizationService,
                dialog);
            mockPagesService.pageTitle.next( 'Campaigns' );
            underTest.subIds = subIds;
            underTest.siteId = currentSiteId;
        } ));

    it( 'Method ngOnInit SHOULD set correct data and call correct methods WHEN finding campaign is error', () => {
        // given
        mockActivatedRoute.params = Observable.of({'id': campaignId,});
        underTest.siteId = currentSiteId;

        spyOn( underTest, 'setQueryParameters' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'findSimilarCategoryCampaigns' ).and.stub();
        spyOn( underTest, 'findReferralLinks' ).and.stub();
        spyOn( mockCreativeService, 'listCreativeAvailabilities' ).and.stub();
        spyOn( mockCreativeService, 'getQuickLink' ).and.stub();
        spyOn( mockSiteService, 'listSubIds' ).and.returnValue( Observable.of( subIdGroups ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.campaignId ).toEqual( campaignId );
        expect( underTest.originTab ).toEqual( 'Recommended' );
        expect( underTest.selectedTab ).toEqual( 0 );
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();

        expect( underTest.setQueryParameters ).toHaveBeenCalled();
        expect( underTest.findSimilarCategoryCampaigns ).not.toHaveBeenCalled();
        expect( underTest.findReferralLinks ).not.toHaveBeenCalled();
        expect( mockCreativeService.listCreativeAvailabilities ).not.toHaveBeenCalled();
        expect( mockCreativeService.getQuickLink ).not.toHaveBeenCalled();
        expect( mockSiteService.listSubIds ).toHaveBeenCalledWith( currentSiteId );
    } );

    it( 'Method ngOnInit SHOULD set correct data and call correct methods WHEN campaign is referral campaign', () => {
        // given
        campaign.categories = campaignCategories;
        campaign.isReferralCampaign = true;
        mockActivatedRoute.params = Observable.of( {
            'id': campaignId,
            'originListTab': originListTab,
            'tabIndex': selectedTabIndex
        } );
        spyOn( underTest, 'setQueryParameters' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( campaign ) );
        spyOn( underTest, 'findSimilarCategoryCampaigns' ).and.stub();
        spyOn( underTest, 'findReferralLinks' ).and.stub();

        spyOn( mockCreativeService, 'listCreativeAvailabilities' ).and.stub();
        spyOn( mockCreativeService, 'getQuickLink' ).and.stub();
        spyOn( mockSiteService, 'listSubIds' ).and.returnValue( Observable.of( subIdGroups ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.campaignId ).toEqual( campaignId );
        expect( underTest.originTab ).toEqual( originListTab );
        expect( underTest.selectedTab ).toEqual( selectedTabIndex );
        expect( underTest.campaign ).toEqual( campaign );
        expect( underTest.isReferralCampaign ).toBeTruthy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.isLoading ).toBeFalsy();

        expect( underTest.setQueryParameters ).toHaveBeenCalled();
        expect( underTest.findSimilarCategoryCampaigns ).toHaveBeenCalledWith( campaignCategories );
        expect( underTest.findReferralLinks ).toHaveBeenCalled();
        expect( mockCreativeService.listCreativeAvailabilities ).not.toHaveBeenCalled();
        expect( mockCreativeService.getQuickLink ).not.toHaveBeenCalled();
        expect( mockSiteService.listSubIds ).toHaveBeenCalledWith( currentSiteId );
    } );

    it( 'Method ngOnInit SHOULD set correct data and call correct methods WHEN campaign is not referral campaign and campaign affiliation status is not approved', () => {
        // given
        campaign.categories = campaignCategories;
        campaign.isReferralCampaign = false;
        campaign.affiliationStatus = 'APPLYING';
        mockActivatedRoute.params = Observable.of( {
            'id': campaignId,
            'originListTab': originListTab,
            'tabIndex': selectedTabIndex
        } );
        spyOn( underTest, 'setQueryParameters' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( campaign ) );
        spyOn( underTest, 'findSimilarCategoryCampaigns' ).and.stub();
        spyOn( underTest, 'findReferralLinks' ).and.stub();
        spyOn( mockCreativeService, 'listCreativeAvailabilities' ).and.stub();
        spyOn( mockCreativeService, 'getQuickLink' ).and.stub();
        spyOn( mockSiteService, 'listSubIds' ).and.returnValue( Observable.of( subIdGroups ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.campaignId ).toEqual( campaignId );
        expect( underTest.originTab ).toEqual( originListTab );
        expect( underTest.selectedTab ).toEqual( selectedTabIndex );
        expect( underTest.campaign ).toEqual( campaign );
        expect( underTest.isReferralCampaign ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.isLoading ).toBeFalsy();

        expect( underTest.setQueryParameters ).toHaveBeenCalled();
        expect( underTest.findSimilarCategoryCampaigns ).toHaveBeenCalledWith( campaignCategories );
        expect( underTest.findReferralLinks ).not.toHaveBeenCalled();
        expect( mockCreativeService.listCreativeAvailabilities ).not.toHaveBeenCalled();
        expect( mockCreativeService.getQuickLink ).not.toHaveBeenCalled();
        expect( mockSiteService.listSubIds ).toHaveBeenCalledWith( currentSiteId );
    } );

    it( 'Method ngOnInit SHOULD set correct data and call correct methods WHEN campaign is not referral campaign and campaign affiliation status is approved quick link available is false', () => {
        // given
        campaign.categories = campaignCategories;
        campaign.isReferralCampaign = false;
        campaign.affiliationStatus = 'APPROVED';
        mockActivatedRoute.params = Observable.of( {
            'id': campaignId,
            'originListTab': originListTab,
            'tabIndex': selectedTabIndex
        } );
        const creativeAvailabilityFlags: Campaign = new Campaign( campaignId, campaignName );
        creativeAvailabilityFlags.quickLinkAvailable = false;

        spyOn( underTest, 'setQueryParameters' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( campaign ) );
        spyOn( underTest, 'findSimilarCategoryCampaigns' ).and.stub();
        spyOn( underTest, 'findReferralLinks' ).and.stub();
        spyOn( mockCreativeService, 'listCreativeAvailabilities' ).and.returnValue( Observable.of( creativeAvailabilityFlags ) );
        spyOn( mockCreativeService, 'getQuickLink' ).and.stub();
        spyOn( mockSiteService, 'listSubIds' ).and.returnValue( Observable.of( subIdGroups ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.campaignId ).toEqual( campaignId );
        expect( underTest.originTab ).toEqual( originListTab );
        expect( underTest.selectedTab ).toEqual( selectedTabIndex );
        expect( underTest.campaign ).toEqual( campaign );
        expect( underTest.isReferralCampaign ).toBeFalsy();
        expect( underTest.isQuickLinkAvailable ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.isLoading ).toBeFalsy();

        expect( underTest.setQueryParameters ).toHaveBeenCalled();
        expect( underTest.findSimilarCategoryCampaigns ).toHaveBeenCalledWith( campaignCategories );
        expect( underTest.findReferralLinks ).not.toHaveBeenCalled();
        expect( mockCreativeService.listCreativeAvailabilities ).toHaveBeenCalledWith( currentSiteId, campaignId );
        expect( mockCreativeService.getQuickLink ).not.toHaveBeenCalled();
        expect( mockSiteService.listSubIds ).toHaveBeenCalledWith( currentSiteId );
    } );

    it( 'Method ngOnInit SHOULD set correct data and call correct methods WHEN campaign is not referral campaign and campaign affiliation status is approved quick link available is true and finding quick link is error ', () => {
        // given
        campaign.categories = campaignCategories;
        campaign.isReferralCampaign = false;
        campaign.affiliationStatus = 'APPROVED';
        mockActivatedRoute.params = Observable.of( {
            'id': campaignId,
            'originListTab': originListTab,
            'tabIndex': selectedTabIndex
        } );
        const creativeAvailabilityFlags: Campaign = new Campaign( campaignId, campaignName );
        creativeAvailabilityFlags.quickLinkAvailable = true;

        spyOn( underTest, 'setQueryParameters' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( campaign ) );
        spyOn( underTest, 'findSimilarCategoryCampaigns' ).and.stub();
        spyOn( underTest, 'findReferralLinks' ).and.stub();
        spyOn( mockCreativeService, 'listCreativeAvailabilities' ).and.returnValue( Observable.of( creativeAvailabilityFlags ) );
        spyOn( mockCreativeService, 'getQuickLink' ).and.returnValue( Observable.throw( error ) );
        spyOn( mockSiteService, 'listSubIds' ).and.returnValue( Observable.of( subIdGroups ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.campaignId ).toEqual( campaignId );
        expect( underTest.originTab ).toEqual( originListTab );
        expect( underTest.selectedTab ).toEqual( selectedTabIndex );
        expect( underTest.campaign ).toEqual( campaign );
        expect( underTest.isReferralCampaign ).toBeFalsy();
        expect( underTest.isQuickLinkAvailable ).toBeTruthy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();

        expect( underTest.setQueryParameters ).toHaveBeenCalled();
        expect( underTest.findSimilarCategoryCampaigns ).toHaveBeenCalledWith( campaignCategories );
        expect( underTest.findReferralLinks ).not.toHaveBeenCalled();
        expect( mockCreativeService.listCreativeAvailabilities ).toHaveBeenCalledWith( currentSiteId, campaignId );
        expect( mockCreativeService.getQuickLink ).toHaveBeenCalledWith( currentSiteId, campaignId );
        expect( mockSiteService.listSubIds ).toHaveBeenCalledWith( currentSiteId );
    } );

    it( 'Method ngOnInit SHOULD set correct data and call correct methods WHEN campaign is not referral campaign and campaign affiliation status is approved quick link available is true and finding quick link is not error ', () => {
        // given
        campaign.categories = campaignCategories;
        campaign.isReferralCampaign = false;
        campaign.affiliationStatus = 'APPROVED';
        mockActivatedRoute.params = Observable.of( {
            'id': campaignId,
            'originListTab': originListTab,
            'tabIndex': selectedTabIndex
        } );
        const creativeAvailabilityFlags: Campaign = new Campaign( campaignId, campaignName );
        creativeAvailabilityFlags.quickLinkAvailable = true;
        const quickLink: QuickLink = new QuickLink();
        const affiliateLink: string = 'affiliateLink';
        quickLink.affiliateLink = affiliateLink;

        spyOn( underTest, 'setQueryParameters' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( campaign ) );
        spyOn( underTest, 'findSimilarCategoryCampaigns' ).and.stub();
        spyOn( underTest, 'findReferralLinks' ).and.stub();
        spyOn( mockCreativeService, 'listCreativeAvailabilities' ).and.returnValue( Observable.of( creativeAvailabilityFlags ) );
        spyOn( mockCreativeService, 'getQuickLink' ).and.returnValue( Observable.of( quickLink ) );
        spyOn( mockSiteService, 'listSubIds' ).and.returnValue( Observable.of( subIdGroups ) );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.campaignId ).toEqual( campaignId );
        expect( underTest.originTab ).toEqual( originListTab );
        expect( underTest.selectedTab ).toEqual( selectedTabIndex );
        expect( underTest.campaign ).toEqual( campaign );
        expect( underTest.quickLink ).toEqual( quickLink );
        expect( underTest.quickLinkUrl ).toEqual( affiliateLink );

        expect( underTest.isReferralCampaign ).toBeFalsy();
        expect( underTest.isQuickLinkAvailable ).toBeTruthy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.setQueryParameters ).toHaveBeenCalled();
        expect( underTest.findSimilarCategoryCampaigns ).toHaveBeenCalledWith( campaignCategories );
        expect( underTest.findReferralLinks ).not.toHaveBeenCalled();
        expect( mockCreativeService.listCreativeAvailabilities ).toHaveBeenCalledWith( currentSiteId, campaignId );
        expect( mockCreativeService.getQuickLink ).toHaveBeenCalledWith( currentSiteId, campaignId );
        expect( mockSiteService.listSubIds ).toHaveBeenCalledWith( currentSiteId );
    } );

    it( 'Method ngAfterviewChecked SHOULD set correct values WHEN called and device is mobile', () => {
        // given
        underTest.affiliateLinkBlock = new ElementRef<any>( null );
        const affiliateLinkBlock = document.createElement( 'div' );
        affiliateLinkBlock.style.width = '100px';
        document.body.appendChild( affiliateLinkBlock );
        const linkBlock = document.createElement( 'div' );
        document.body.appendChild( linkBlock );
        underTest.linkBlock = new ElementRef<any>( linkBlock );
        underTest.affiliateLinkBlock = new ElementRef<any>( affiliateLinkBlock );
        const blockWidth = underTest.affiliateLinkBlock.nativeElement.offsetWidth;
        spyOnProperty( window, 'innerWidth' ).and.returnValue( 400 );

        // when
        underTest.ngAfterViewChecked();

        // then
        expect( underTest.linkBlock.nativeElement.style.width ).toEqual( blockWidth * 0.7 + 'px' );
    } );

    it( 'Method ngAfterviewChecked SHOULD set correct values WHEN called and device is not mobile', () => {
        // given
        underTest.affiliateLinkBlock = new ElementRef<any>( null );
        const affiliateLinkBlock = document.createElement( 'div' );
        affiliateLinkBlock.style.width = '500px';
        document.body.appendChild( affiliateLinkBlock );
        const linkBlock = document.createElement( 'div' );
        document.body.appendChild( linkBlock );
        underTest.linkBlock = new ElementRef<any>( linkBlock );
        underTest.affiliateLinkBlock = new ElementRef<any>( affiliateLinkBlock );
        const blockWidth = underTest.affiliateLinkBlock.nativeElement.offsetWidth;
        spyOnProperty( window, 'innerWidth' ).and.returnValue( 800 );

        // when
        underTest.ngAfterViewChecked();

        // then
        expect( underTest.linkBlock.nativeElement.style.width ).toEqual( blockWidth - 32 + 'px' );
    } );

    it( 'Method findReferralLinks SHOULD set correct data WHEN finding enabled influencer referral is error', () => {
        // given
        underTest.isLoading = true;
        spyOn( mockCountryService, 'getPublisherCountryCode' ).and.returnValue( Observable.of( countryCode ) );
        spyOn( mockPublisherAccountService, 'getHashedPublisherId' ).and.returnValue( Observable.of( hashedPublisherId ) );
        spyOn( mockCampaignService, 'isEnabledInfluencerReferral' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'generatePublisherInvitationLinkUrl' ).and.stub();
        spyOn( underTest, 'generateInfluencerInvitationLinkUrl' ).and.stub();

        // when
        underTest.findReferralLinks();

        // then
        expect( underTest.referralLinkClassName ).toBe( '' );
        expect( underTest.heightForTwoUrls ).toBe( '' );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.generatePublisherInvitationLinkUrl ).not.toHaveBeenCalled();
        expect( underTest.generateInfluencerInvitationLinkUrl ).not.toHaveBeenCalled();
    } );

    it( 'Method findReferralLinks SHOULD set correct data WHEN isEnabledInfluencerReferral is false', () => {
        // given
        underTest.isLoading = true;
        spyOn( mockCountryService, 'getPublisherCountryCode' ).and.returnValue( Observable.of( countryCode ) );
        spyOn( mockPublisherAccountService, 'getHashedPublisherId' ).and.returnValue( Observable.of( hashedPublisherId ) );
        spyOn( mockCampaignService, 'isEnabledInfluencerReferral' ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, 'generatePublisherInvitationLinkUrl' ).and.returnValue( publisherInvitationLinkUrl );
        spyOn( underTest, 'generateInfluencerInvitationLinkUrl' ).and.stub();

        // when
        underTest.findReferralLinks();

        // then
        expect( underTest.referralLinkClassName ).toBe( '' );
        expect( underTest.heightForTwoUrls ).toBe( '' );
        expect( underTest.publisherInvitationLinkUrl ).toBe( publisherInvitationLinkUrl );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.generateInfluencerInvitationLinkUrl ).not.toHaveBeenCalled();
    } );

    it( 'Method findReferralLinks SHOULD set correct data WHEN isEnabledInfluencerReferral is true', () => {
        // given
        underTest.isLoading = true;
        const influencerInvitationLinkUrl = "influencerInvitationLinkUrl";
        spyOn( mockCountryService, 'getPublisherCountryCode' ).and.returnValue( Observable.of( countryCode ) );
        spyOn( mockPublisherAccountService, 'getHashedPublisherId' ).and.returnValue( Observable.of( hashedPublisherId ) );
        spyOn( mockCampaignService, 'isEnabledInfluencerReferral' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'generatePublisherInvitationLinkUrl' ).and.returnValue( publisherInvitationLinkUrl );
        spyOn( underTest, 'generateInfluencerInvitationLinkUrl' ).and.returnValue( influencerInvitationLinkUrl );

        // when
        underTest.findReferralLinks();

        // then
        expect( underTest.referralLinkClassName ).toBe( 'referral-links' );
        expect( underTest.heightForTwoUrls ).toBe( 'campaign-header-height-for-Urls' );
        expect( underTest.publisherInvitationLinkUrl ).toBe( publisherInvitationLinkUrl );
        expect( underTest.influencerInvitationLinkUrl ).toBe( influencerInvitationLinkUrl );
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it('Method onCopyLink SHOULD call showSuccess WHEN given true', () => {
        // given
        spyOn(mockAlertService, 'showSuccess').and.stub();
        spyOn(mockLocalizationService, 'localize').and.returnValue('Affiliate link is copied');
        underTest.quickLinkUrl = 'quickLinkUrl';

        // when
        underTest.onCopyLink( true );

        // then
        expect(mockAlertService.showSuccess).toHaveBeenCalledWith('Affiliate link is copied', 'quickLinkUrl');
        expect(mockLocalizationService.localize).toHaveBeenCalledWith('Affiliate link is copied');
    } );

    it('Method onCopyLink SHOULD not call showSuccess WHEN given false', () => {
        // given
        spyOn(mockAlertService, 'showSuccess').and.stub();
        spyOn(mockLocalizationService, 'localize').and.returnValue('Link copied.');

        // when
        underTest.onCopyLink( false );

        // then
        expect(mockAlertService.showSuccess).not.toHaveBeenCalled();
        expect(mockLocalizationService.localize).not.toHaveBeenCalled();
    } );

    it('Method confirmApplication SHOULD add given campaign ID to applyingCampaignIds WHEN given campaign ID is not including applyingCampaignIds', () => {
        // given
        underTest.applyingCampaignIds = [];
        spyOn( underTest, 'setPopupConfiguration' ).and.stub();

        // when
        underTest.confirmApplication( campaignId );

        // then
        expect( underTest.applyingCampaignIds[0] ).toEqual( campaignId );
        expect( underTest.setPopupConfiguration ).toHaveBeenCalled();
    } );

    it('Method confirmApplication SHOULD add given campaign ID to applyingCampaignIds WHEN given campaign ID is not including applyingCampaignIds', () => {
        // given
        const campaignId1 = 222;
        underTest.applyingCampaignIds = [campaignId1, campaignId];
        spyOn( underTest, 'setPopupConfiguration' ).and.stub();

        // when
        underTest.confirmApplication( campaignId );

        // then
        expect( underTest.applyingCampaignIds[0] ).toEqual( campaignId1 );
        expect( underTest.applyingCampaignIds[1] ).toEqual( campaignId );
        expect( underTest.setPopupConfiguration ).toHaveBeenCalled();
    } );

    it('Method setPopupConfiguration SHOULD set correct data WHEN called', () => {
        // when
        underTest.setPopupConfiguration();

        // then
        expect( underTest.popupConfiguration.title ).toEqual( 'Confirmation' );
        expect( underTest.popupConfiguration.actionCancellationButtonName ).toEqual( 'No' );
        expect( underTest.popupConfiguration.actionConfirmationButtonName ).toEqual( 'Yes, I accept' );
        expect( underTest.popupConfiguration.isActionConfirmationButtonLeft ).toBeFalsy();
        expect( underTest.popupConfiguration.message ).toEqual( 'Do you accept all terms and conditions for the promotion of selected campaigns?' );
        expect( underTest.isVisibleConfirmPopup ).toBeTruthy();
    } );

    it('Method confirmPopup SHOULD call correct methods WHEN given true', () => {
        // given
        const applyingCampaignIds = [campaignId];
        underTest.applyingCampaignIds = applyingCampaignIds;
        underTest.isVisibleConfirmPopup = true;
        spyOn( underTest, 'applyCampaigns' ).and.stub();
        spyOn( underTest, 'showApplyCampaignDonePopUp' ).and.stub();

        // when
        underTest.confirmPopup( true );

        // then
        expect( underTest.applyingCampaignIds ).toEqual( applyingCampaignIds );
        expect( underTest.isVisibleConfirmPopup ).toBeFalsy();
        expect( underTest.applyCampaigns ).toHaveBeenCalled();
        expect( underTest.showApplyCampaignDonePopUp ).toHaveBeenCalled();
    } );

    it('Method confirmPopup SHOULD call correct methods WHEN given false', () => {
        // given
        const applyingCampaignIds = [campaignId];
        underTest.applyingCampaignIds = applyingCampaignIds;
        underTest.isVisibleConfirmPopup = true;
        spyOn( underTest, 'applyCampaigns' ).and.stub();
        spyOn( underTest, 'showApplyCampaignDonePopUp' ).and.stub();

        // when
        underTest.confirmPopup( false );

        // then
        expect( underTest.applyingCampaignIds.length ).toEqual( 0 );
        expect( underTest.isVisibleConfirmPopup ).toBeFalsy();
        expect( underTest.applyCampaigns ).not.toHaveBeenCalled();
        expect( underTest.showApplyCampaignDonePopUp ).not.toHaveBeenCalled();
    } );

    it('Method applyCampaigns SHOULD call correct methods WHEN updating affiliation status is error', () => {
        // given
        underTest.isVisibleConfirmPopup = true;
        spyOn( mockCampaignService, 'applyCampaignsAndGetResponseStatus' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'ngOnInit' ).and.stub();

        // when
        underTest.applyCampaigns();

        // then
        expect( underTest.isVisibleConfirmPopup ).toBeFalsy();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.ngOnInit ).not.toHaveBeenCalled();
    } );

    it('Method applyCampaigns SHOULD call correct methods WHEN updating affiliation status is error', () => {
        // given
        const updatedCount = 1;
        const applyingCampaignIds = [campaignId];
        underTest.applyingCampaignIds = applyingCampaignIds;
        underTest.isVisibleConfirmPopup = true;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockCampaignService, 'applyCampaignsAndGetResponseStatus' ).and.returnValue( Observable.of( updatedCount ) );
        spyOn( underTest, 'ngOnInit' ).and.stub();

        // when
        underTest.applyCampaigns();

        // then
        expect( underTest.isVisibleConfirmPopup ).toBeFalsy();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( underTest.ngOnInit ).toHaveBeenCalled();
    } );

    it('Method findSimilarCategoryCampaigns SHOULD do nothing WHEN given categories is null', () => {
        // given
        underTest.isLoading = true;
        spyOn( mockCampaignService, 'listUnaffiliatedCampaigns' ).and.stub();

        // when
        underTest.findSimilarCategoryCampaigns( null );

        // then
        expect( underTest.isLoading ).toBeTruthy();
        expect( mockCampaignService.listUnaffiliatedCampaigns ).not.toHaveBeenCalled();
    } );

    it('Method findSimilarCategoryCampaigns SHOULD do nothing WHEN given categories is null', () => {
        // given
        underTest.isLoading = true;
        spyOn( mockCampaignService, 'listUnaffiliatedCampaigns' ).and.stub();

        // when
        underTest.findSimilarCategoryCampaigns( [] );

        // then
        expect( underTest.isLoading ).toBeTruthy();
        expect( mockCampaignService.listUnaffiliatedCampaigns ).not.toHaveBeenCalled();
    } );

    it('Method findSimilarCategoryCampaigns SHOULD set correct data WHEN given categories is not null and categories size is not zero and finding unaffiliated campaigns is error', () => {
        // given
        spyOn( mockCampaignService, 'listUnaffiliatedCampaigns' ).and.returnValue( Observable.throw( error ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );

        // when
        underTest.findSimilarCategoryCampaigns( campaignCategories );

        // then
        expect( underTest.similarCategory ).toEqual( categoryName );
        expect( underTest.similarCategoryValue ).toEqual( '11' );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
        expect( mockCampaignService.listUnaffiliatedCampaigns ).toHaveBeenCalledWith(
            currentSiteId, '', categoryValueCharacter, '', '', '', 0, 18 );
    } );

    it('Method findSimilarCategoryCampaigns SHOULD set correct data WHEN given categories is not null and categories size is not zero and finding unaffiliated campaigns is success', () => {
        // given
        const campaignId1 = 124;
        const unAffiliatedCampaign1: Campaign = new Campaign( campaignId, campaignName );
        const unAffiliatedCampaign2: Campaign = new Campaign( campaignId1, campaignName );
        const unAffiliatedCampaigns: Campaign[] = [unAffiliatedCampaign1, unAffiliatedCampaign2];
        underTest.campaign = campaign;
        spyOn( mockCampaignService, 'listUnaffiliatedCampaigns' ).and.returnValue( Observable.of( unAffiliatedCampaigns ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( underTest, 'createSimilarCategoryCampaignsBy' ).and.stub();

        // when
        underTest.findSimilarCategoryCampaigns( campaignCategories );

        // then
        expect( underTest.similarCategory ).toEqual( categoryName );
        expect( underTest.similarCategoryValue ).toEqual( '11' );
        expect( underTest.campaigns ).not.toBeNull();
        expect( underTest.campaigns.length ).toEqual( 1 );
        expect( underTest.campaigns[0] ).toEqual( unAffiliatedCampaign2 );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
        expect( mockCampaignService.listUnaffiliatedCampaigns ).toHaveBeenCalledWith(
            currentSiteId, '', categoryValueCharacter, '', '', '', 0, 18 );
        expect( underTest.createSimilarCategoryCampaignsBy ).toHaveBeenCalledWith( [unAffiliatedCampaign2] );
    } );

    it('Method showDetails SHOULD set correct data WHEN called', () => {
        // given
        const creativeType: number = 1;
        const creative: ShowCreative = new ShowCreative( campaignId, 'RUNNING', creativeType, null );
        underTest.isCreativeVisible = false;

        // when
        underTest.showDetails( creative );

        // then
        expect( underTest.isCreativeVisible ).toBeTruthy();
        expect( underTest.creative ).toEqual( creative );
    } );

    it('Method hideCreativeDetails SHOULD set correct data WHEN called', () => {
        // given
        const tabIndex: number = 2;
        underTest.isCreativeVisible = true;

        // when
        underTest.hideCreativeDetails( tabIndex );

        // then
        expect( underTest.selectedTab ).toEqual( tabIndex );
        expect( underTest.isCreativeVisible ).toBeFalsy();
    } );

    it('Method showFinishedAffiliationPopUp SHOULD do nothing WHEN isTutorialActivated is false', () => {
        // given
        underTest.isVisibleTutorialCopiedAffiliationDone = false;
        spyOn( underTest, 'isTutorialActivated' ).and.returnValue( false );

        // when
        underTest.showFinishedAffiliationPopUp();

        // then
        expect( underTest.tutorialAffiliatedDonePopupConfiguration.title ).toEqual( '' );
        expect( underTest.tutorialAffiliatedDonePopupConfiguration.actionConfirmationButtonName ).toEqual( '' );
        expect( underTest.tutorialAffiliatedDonePopupConfiguration.messages ).toEqual( undefined );
        expect( underTest.isVisibleTutorialCopiedAffiliationDone ).toBeFalsy();
    } );

    it('Method hideCreativeDetails SHOULD do nothing WHEN isTutorialActivated is true and current step is not tapGetAffiliationLinkEnd', () => {
        // given
        underTest.isVisibleTutorialCopiedAffiliationDone = false;
        spyOn( underTest, 'isTutorialActivated' ).and.returnValue( true );
        spyOn( underTest, 'getCurrentStep' ).and.returnValue( 'tapCopy' );

        // when
        underTest.showFinishedAffiliationPopUp();

        // then
        expect( underTest.tutorialAffiliatedDonePopupConfiguration.title ).toEqual( '' );
        expect( underTest.tutorialAffiliatedDonePopupConfiguration.actionConfirmationButtonName ).toEqual( '' );
        expect( underTest.tutorialAffiliatedDonePopupConfiguration.messages ).toEqual( undefined );
        expect( underTest.isVisibleTutorialCopiedAffiliationDone ).toBeFalsy();
    } );

    it('Method hideCreativeDetails SHOULD set correct data WHEN isTutorialActivated is true and current step is tapGetAffiliationLinkEnd', () => {
        // given
        underTest.isVisibleTutorialCopiedAffiliationDone = false;
        spyOn( underTest, 'isTutorialActivated' ).and.returnValue( true );
        spyOn( underTest, 'getCurrentStep' ).and.returnValue( 'tapGetAffiliationLinkEnd' );

        // when
        underTest.showFinishedAffiliationPopUp();

        // then
        expect( underTest.tutorialAffiliatedDonePopupConfiguration.title ).toEqual( 'Confirmation' );
        expect( underTest.tutorialAffiliatedDonePopupConfiguration.actionConfirmationButtonName ).toEqual( 'Yes' );
        expect( underTest.tutorialAffiliatedDonePopupConfiguration.messages.length ).toEqual( 2 );
        expect( underTest.tutorialAffiliatedDonePopupConfiguration.messages[0] ).toEqual( 'You got the affiliate link to promote the campaign on your website.' );
        expect( underTest.tutorialAffiliatedDonePopupConfiguration.messages[1] ).toEqual( 'Please add it to your site and lead site visitors to click and purchase on merchant site.' );
        expect( underTest.isVisibleTutorialCopiedAffiliationDone ).toBeTruthy();
    } );

    it('Method closeFinishedAffiliationPopUp SHOULD set correct data and call correct method WHEN called', () => {
        // given
        underTest.isVisibleTutorialCopiedAffiliationDone = true;
        spyOn( underTest, 'handleGetAnAffiliateLinkPopupResult' ).and.stub();

        // when
        underTest.closeFinishedAffiliationPopUp();

        // then
        expect( underTest.isVisibleTutorialCopiedAffiliationDone ).toBeFalsy();
        expect( underTest.handleGetAnAffiliateLinkPopupResult ).toHaveBeenCalled();
    } );

    it('Method showApplyCampaignDonePopUp SHOULD do nothing WHEN isTutorialActivated is false', () => {
        // given
        underTest.isVisibleTutorialAppliedCampaignDone = false;
        spyOn( underTest, 'isTutorialActivated' ).and.returnValue( false );

        // when
        underTest.showApplyCampaignDonePopUp();

        // then
        expect( underTest.tutorialApplyCampaignDonePopupConfiguration.title ).toEqual( '' );
        expect( underTest.tutorialApplyCampaignDonePopupConfiguration.actionConfirmationButtonName ).toEqual( '' );
        expect( underTest.tutorialApplyCampaignDonePopupConfiguration.messages ).toEqual( undefined );
        expect( underTest.isVisibleTutorialAppliedCampaignDone ).toBeFalsy();
    } );

    it('Method showApplyCampaignDonePopUp SHOULD do nothing WHEN isTutorialActivated is true and current step is not tapYes', () => {
        // given
        underTest.isVisibleTutorialAppliedCampaignDone = false;
        spyOn( underTest, 'isTutorialActivated' ).and.returnValue( true );
        spyOn( underTest, 'getCurrentStep' ).and.returnValue( 'tapGetAffiliationLinkEnd' );

        // when
        underTest.showApplyCampaignDonePopUp();

        // then
        expect( underTest.tutorialApplyCampaignDonePopupConfiguration.title ).toEqual( '' );
        expect( underTest.tutorialApplyCampaignDonePopupConfiguration.actionConfirmationButtonName ).toEqual( '' );
        expect( underTest.tutorialApplyCampaignDonePopupConfiguration.messages ).toEqual( undefined );
        expect( underTest.isVisibleTutorialAppliedCampaignDone ).toBeFalsy();
    } );

    it('Method showApplyCampaignDonePopUp SHOULD set correct data WHEN isTutorialActivated is true and current step is tapYes', () => {
        // given
        underTest.isVisibleTutorialAppliedCampaignDone = false;
        spyOn( underTest, 'isTutorialActivated' ).and.returnValue( true );
        spyOn( underTest, 'getCurrentStep' ).and.returnValue( 'tapYes' );

        // when
        underTest.showApplyCampaignDonePopUp();

        // then
        expect( underTest.tutorialApplyCampaignDonePopupConfiguration.title ).toEqual( 'Congratulations!' );
        expect( underTest.tutorialApplyCampaignDonePopupConfiguration.actionConfirmationButtonName ).toEqual( 'Yes' );
        expect( underTest.tutorialApplyCampaignDonePopupConfiguration.messages.length ).toEqual( 1 );
        expect( underTest.tutorialApplyCampaignDonePopupConfiguration.messages[0] ).toEqual( 'You have been affiliated with your first campaign' );
        expect( underTest.isVisibleTutorialAppliedCampaignDone ).toBeTruthy();
    } );

    it('Method closeFinishedAffiliationPopUp SHOULD set correct data and call correct method WHEN called', () => {
        // given
        underTest.isVisibleTutorialAppliedCampaignDone = true;
        spyOn( mockRouter, 'navigate' ).and.stub();

        // when
        underTest.closeApplyCampaignDonePopUp();

        // then
        expect( underTest.isVisibleTutorialAppliedCampaignDone ).toBeFalsy();
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard'] );
    } );

    it('Method handleGetAnAffiliateLinkPopupResult SHOULD set correct data and call correct method WHEN called', () => {
        // given
        underTest.isVisibleTutorialAppliedCampaignDone = true;
        underTest.isLoading = true;
        spyOn( mockPublisherAccountService, 'updateOnboardingStatus' ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, 'endApplyCampaignTutorial' ).and.stub();
        spyOn( mockRouter, 'navigate' ).and.stub();

        // when
        underTest.handleGetAnAffiliateLinkPopupResult();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.endApplyCampaignTutorial ).toHaveBeenCalled();
        expect( mockPublisherAccountService.updateOnboardingStatus ).toHaveBeenCalledWith( 'TASK_COMPLETED' );
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard'] );
    } );

    it('Method setQueryParameters SHOULD set correct data method WHEN called', () => {
        // given
        const keyword: string = 'keyword';
        const categories: string = 'categories';
        const campaignTypes: string = 'campaignTypes';
        const customerCountries: string = 'customerCountries';
        const campaignApplications: string = 'campaignApplications';
        mockActivatedRoute.queryParams = Observable.of( {
            'keyword': keyword,
            'categories': categories, 'campaignTypes': campaignTypes,
            'campaignApplications': campaignApplications,
            'customerCountries': customerCountries
        } );

        // when
        underTest.setQueryParameters();

        // then
        expect( underTest.campaignSearchCondition ).not.toBeNull();
        expect( underTest.campaignSearchCondition.keyword ).toEqual( keyword );
        expect( underTest.campaignSearchCondition.campaignCategories ).toEqual( categories );
        expect( underTest.campaignSearchCondition.campaignTypes ).toEqual( campaignTypes );
        expect( underTest.campaignSearchCondition.campaignApplications ).toEqual( campaignApplications );
        expect( underTest.campaignSearchCondition.countries ).toEqual( customerCountries );
    } );

    it('Method generatePublisherInvitationLinkUrl SHOULD return correct url WHEN isProductionGlobalDashboard is true', () => {
        // given
        const countryCode = 'sg';
        const appendParameterUrl = 'country=sg&referral_id=hashedPublisherId';
        const currentUrl = 'http://localhost:4200';
        const expected = 'https://pub.accesstrade.global/#/sign-up?country=sg&referral_id=hashedPublisherId';
        spyOn( underTest, 'getCurrentUrl' ).and.returnValue( currentUrl );
        spyOn( underTest, 'isProductionGlobalDashboard' ).and.returnValue( true );
        spyOn( underTest, 'appendParameters' ).and.returnValue( appendParameterUrl );

        // when
        const actual = underTest.generatePublisherInvitationLinkUrl( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
        expect( underTest.isProductionGlobalDashboard ).toHaveBeenCalled();
        expect( underTest.appendParameters ).toHaveBeenCalledWith( countryCode, hashedPublisherId );
    } );

    it('Method generatePublisherInvitationLinkUrl SHOULD return correct url WHEN isProductionGlobalDashboard is false', () => {
        // given
        const countryCode = 'id';
        const appendParameterUrl = 'country=sg&referral_id=hashedPublisherId';
        const currentUrl = 'http://localhost:4200';
        const expected = 'http://localhost:4200/#/sign-up?country=sg&referral_id=hashedPublisherId';
        spyOn( underTest, 'getCurrentUrl' ).and.returnValue( currentUrl );
        spyOn( underTest, 'isProductionGlobalDashboard' ).and.returnValue( false );
        spyOn( underTest, 'appendParameters' ).and.returnValue( appendParameterUrl );

        // when
        const actual = underTest.generatePublisherInvitationLinkUrl( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
        expect( underTest.isProductionGlobalDashboard ).toHaveBeenCalled();
        expect( underTest.appendParameters ).toHaveBeenCalledWith( countryCode, hashedPublisherId );
    } );

    it('Method generateInfluencerInvitationLinkUrl SHOULD return correct url WHEN called', () => {
        // given
        const countryCode = 'sg';
        const appendParameterUrl = 'country=sg&referral_id=hashedPublisherId';
        const influencerDashboardUrl = 'https://localhost:5202';
        const expected = 'https://localhost:5202/#/sign-in?country=sg&referral_id=hashedPublisherId';
        spyOn( underTest, 'getInfluencerDashboardUrl' ).and.returnValue( influencerDashboardUrl );
        spyOn( underTest, 'appendParametersForInfluencerReferral' ).and.returnValue( appendParameterUrl );

        // when
        const actual = underTest.generateInfluencerInvitationLinkUrl( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
        expect( underTest.appendParametersForInfluencerReferral ).toHaveBeenCalledWith( countryCode, hashedPublisherId );
    } );

    it('Method appendParameters SHOULD return parameter with country code WHEN isCountrySelectionEnabled is true', () => {
        // given
        const countryCode = 'SG';
        const expected = 'country=sg&referral_id=hashedPublisherId';
        spyOn( underTest, 'isCountrySelectionEnabled' ).and.returnValue( true );

        // when
        const actual = underTest.appendParameters( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
    } );

    it('Method appendParameters SHOULD return parameter without country code WHEN isCountrySelectionEnabled is false', () => {
        // given
        const countryCode = 'TH';
        const expected = 'referral_id=hashedPublisherId';
        spyOn( underTest, 'isCountrySelectionEnabled' ).and.returnValue( false );

        // when
        const actual = underTest.appendParameters( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
    } );

    it('Method appendParametersForInfluencerReferral SHOULD return correct data WHEN called', () => {
        // given
        const countryCode = 'SG';
        const expected = 'country=sg&referral_id=hashedPublisherId';

        // when
        const actual = underTest.appendParametersForInfluencerReferral( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
    } );

    it( 'Method onCopyReferralLink SHOULD call upsertReferral method and showSuccess WHEN given true and upsertReferral success', () => {
        // given
        spyOn( mockReferralService, 'upsertReferral' ).and.returnValue( Observable.of( true ) );
        spyOn(mockAlertService, 'showSuccess').and.returnValue(undefined);

        // when
        underTest.onCopyReferralLink( true );

        // then
        expect( mockReferralService.upsertReferral ).toHaveBeenCalled();
        expect(mockAlertService.showSuccess).toHaveBeenCalled();
    } );

    it( 'Method onCopyReferralLink SHOULD call upsertReferral method and showErrorSimple WHEN upsert referral is error', () => {
        // given
        spyOn( mockReferralService, 'upsertReferral' ).and.returnValue( Observable.throw( error ) );
        spyOn(mockAlertService, 'showError').and.stub();
        // when
        underTest.onCopyReferralLink( true );

        // then
        expect( mockReferralService.upsertReferral ).toHaveBeenCalled();
        expect(mockAlertService.showError).toHaveBeenCalled();
    } );

    it( 'Method onCopyReferralLink SHOULD do nothing WHEN given false', () => {
        // given
        spyOn( mockReferralService, 'upsertReferral' ).and.returnValue( Observable.of( true ) );

        // when
        underTest.onCopyReferralLink( false );

        // then
        expect( mockReferralService.upsertReferral ).not.toHaveBeenCalled();
    } );

    it('Method onCopyProductFeedLink SHOULD set alertProductFeedCopiedSwitch to true WHEN isCopied is true', () => {
        // given
        const message = 'show_product_feed_alert_success';
        spyOn(mockLocalizationService, 'localize').and.returnValue(message);
        spyOn(mockAlertService, 'showSuccess').and.stub();

        // when
        underTest.onCopyProductFeedLink(true);

        // then
        expect(mockLocalizationService.localize).toHaveBeenCalledWith(message);
        expect(mockAlertService.showSuccess).toHaveBeenCalled();
    });

    it('Method ngAfterViewInit SHOULD call correct method WHEN called', () => {
        // given
        const productFeeds: ProductFeed[] = [
            {
                baseUrl: 'baseUrl',
                name: 'Product Feed 1',
                description: 'description',
                updatedTime: 'updatedTime',
                creativeId: 1,
            },
            {
                baseUrl: 'baseUrl',
                name: 'Product Feed 2',
                description: 'description',
                updatedTime: 'updatedTime',
                creativeId: 2,
            }
        ];
        underTest.selectedProductFeed = new ProductFeed();
        spyOn(mockCreativeService.selectedProductFeed$, 'subscribe').and.callFake((callback) => {
            callback(productFeeds[0]);
        });
        spyOn(mockDeviceService.isMobile$, 'subscribe').and.callFake((callback) => {
            callback(true);
        });

        // when
        underTest.ngAfterViewInit();

        // then
        expect(mockCreativeService.selectedProductFeed$.subscribe).toHaveBeenCalled();
        expect(underTest.selectedProductFeed).toEqual(productFeeds[0]);
    });

    it('Method showProductFeedDetail SHOULD assign correct class to element WHEN called', () => {
        // given
        underTest.campaignDetailsContent = new ElementRef(document.createElement('div'));
        underTest.productFeedDetails = new ElementRef(document.createElement('div'));
        const campaignDetailElement = underTest.campaignDetailsContent.nativeElement;
        const productFeedDetailElement = underTest.productFeedDetails.nativeElement;
        spyOn(campaignDetailElement.classList, 'add').withArgs('hidden').and.stub();
        spyOn(productFeedDetailElement.classList, 'remove').withArgs('hidden').and.stub();

        // when
        underTest.showProductFeedDetail();

        // then
        expect(campaignDetailElement.classList.add).toHaveBeenCalledWith('hidden');
        expect(productFeedDetailElement.classList.remove).toHaveBeenCalledWith('hidden');
    });

    it('Method showProductFeedDetail SHOULD not assign class to element WHEN campaignDetailsContent or productFeedDetails undefined', () => {
        // given
        underTest.campaignDetailsContent = undefined as ElementRef;
        underTest.productFeedDetails = undefined as ElementRef;
        const campaignDetailElement = undefined as ElementRef;
        const productFeedDetailElement = undefined as ElementRef;

        // when
        underTest.showProductFeedDetail();

        // then
        expect(underTest.campaignDetailsContent).toBeUndefined();
        expect(underTest.productFeedDetails).toBeUndefined();
        expect(campaignDetailElement).toBeUndefined();
        expect(productFeedDetailElement).toBeUndefined();
    });

    it('Method hideProductFeedDetail SHOULD assign correct class to element WHEN called', () => {
        // given
        underTest.campaignDetailsContent = new ElementRef(document.createElement('div'));
        underTest.productFeedDetails = new ElementRef(document.createElement('div'));
        const campaignDetailElement = underTest.campaignDetailsContent.nativeElement;
        const productFeedDetailElement = underTest.productFeedDetails.nativeElement;
        spyOn(campaignDetailElement.classList, 'remove').withArgs('hidden').and.stub();
        spyOn(productFeedDetailElement.classList, 'add').withArgs('hidden').and.stub();

        // when
        underTest.hideProductFeedDetail();

        // then
        expect(campaignDetailElement.classList.remove).toHaveBeenCalledWith('hidden');
        expect(productFeedDetailElement.classList.add).toHaveBeenCalledWith('hidden');
    });

    it('Method hideProductFeedDetail SHOULD not assign class to element WHEN campaignDetailsContent or productFeedDetails undefined', () => {
        // given
        underTest.campaignDetailsContent = undefined as ElementRef;
        underTest.productFeedDetails = undefined as ElementRef;
        const campaignDetailElement = undefined as ElementRef;
        const productFeedDetailElement = undefined as ElementRef;

        // when
        underTest.hideProductFeedDetail();

        // then
        expect(underTest.campaignDetailsContent).toBeUndefined();
        expect(underTest.productFeedDetails).toBeUndefined();
        expect(campaignDetailElement).toBeUndefined();
        expect(productFeedDetailElement).toBeUndefined();
    });
});
