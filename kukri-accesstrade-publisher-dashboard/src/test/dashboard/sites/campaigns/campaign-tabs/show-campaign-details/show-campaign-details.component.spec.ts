import { TestBed, inject } from '@angular/core/testing';
import { Observable } from 'rxjs/Observable';
import {
    Campaign,
    CampaignService,
    LocalStorageService,
    ShowCampaignDetailsComponent,
    SiteService,
    CreativeService,
    QuickLink,
    affiliationStatus,
    PublisherAccountService,
    CampaignTabService
} from '../../../../../../app';
import { Assert } from '../../../../../assert';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

class MockTranslateService {
    get: Observable<any> = null;
}

class MockRouter {
    navigate(): void { }
}

class MockLocalStorageService {
    getStringItem( key: string ): string | null {
        return '';
    }
}

class MockCampaignService {
    getCampaignDetails( siteId: number, campaignId: number ): Observable<Campaign> {
        return null;
    }
    applyCampaignsAndGetResponseStatus() {};
    isAffiliated() {};
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }
}

class MockPublisherAccountService {
    getCurrency(): Observable<String> { return null };
};

class MockCreativeService {
    getQuickLink( siteId: number, campaignId: number ): Observable<QuickLink> { return null };
};

class MockCampaignTabService {
    selectCampaign(): void { };
    closeTabs(): void { };
}

describe( 'ShowCampaignDetailsComponent Test', () => {
    let underTest: ShowCampaignDetailsComponent;
    const mockCampaignService = new MockCampaignService();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockSiteService = new MockSiteService();
    const mockCreativeService = new MockCreativeService();
    const mockRouter = new MockRouter();
    const mockTranslateService = new MockTranslateService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockCampaignTabService = new MockCampaignTabService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CreativeService, useValue: mockCreativeService },
                { provide: Router, useValue: mockRouter },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: CampaignTabService, useValue: mockCampaignTabService }
            ]
        } );
    } );

    beforeEach( inject( [ CampaignService, SiteService, LocalStorageService , CreativeService , Router, TranslateService, PublisherAccountService, CampaignTabService],
        ( campaignService: CampaignService,
            siteService: SiteService,
            localStorageService: LocalStorageService,
            creativeService: CreativeService,
            router: Router,
            translateService: TranslateService,
            publisherAccountService: PublisherAccountService,
            campaignTabService: CampaignTabService) => {
            underTest = new ShowCampaignDetailsComponent(
                    campaignService,
                    siteService,
                    localStorageService,
                    publisherAccountService,
                    creativeService,
                    router,
                    translateService,
                    campaignTabService);
        } ) );

    it( 'Method ngOnInit SHOULD set campaign details and display description WHEN not occurred error', () => {
        // given
        const siteId = 101;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of(Campaign) );

        const displayDescription = 'This is a display description.';
        spyOn( underTest, 'getDisplayDescription' ).and.returnValue( displayDescription );
        spyOn( underTest, 'removeCategoryRewardWithoutName').and.stub();
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.getCampaignDetails ).toHaveBeenCalledWith( siteId, underTest.campaignId );
        expect( underTest.getDisplayDescription ).toHaveBeenCalledWith(
                underTest.campaign.description, underTest.campaign.englishDescription );
        expect( underTest.removeCategoryRewardWithoutName ).toHaveBeenCalled();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( false );
        expect( underTest.isApplicationConfirmationPopupAllowed ).toBe( false );
        expect( underTest.campaign ).not.toBeNull();
        expect( underTest.applicationConfirmationPopupConfiguration ).not.toBeNull();
        expect( underTest.isCreativeLinksDisplay ).toBeFalsy();
        Assert.assertSame( underTest.campaign.displayDescription, displayDescription );
    } );

    it( 'Method ngOnInit SHOULD set no campaign details and true on failed WHEN occurred error', () => {
        // given
        const siteId = 101;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        const error = new Error();
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.throw( error ) );

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.getCampaignDetails ).toHaveBeenCalledWith( siteId, underTest.campaignId );

        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isApplicationConfirmationPopupAllowed ).toBe( false );
        expect( underTest.applicationConfirmationPopupConfiguration ).not.toBeNull();
        expect( underTest.isCreativeLinksDisplay ).toBeFalsy();
    } );

    it( 'Method ngOnInit SHOULD set quick link url WHEN campaign status is approved and quick link is active', () => {
        // given
        const siteId = 101;
        const campaignId = '102';
        const campaign = new Campaign(siteId, campaignId);
        campaign.affiliationStatus = affiliationStatus.approved;
        underTest.isQuickLinkAvailable = true;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of(campaign) );
        spyOn( underTest, 'getDisplayDescription' ).and.stub();
        spyOn( underTest, 'removeCategoryRewardWithoutName').and.stub();
        spyOn( underTest, 'setCurrency' ).and.stub();
        const expectedQuickLinkUrl = 'http://quicklink.com';
        const quickLink = new QuickLink();
        quickLink.affiliateLink = expectedQuickLinkUrl;
        spyOn( mockCreativeService, 'getQuickLink' ).and.returnValue( Observable.of(quickLink) );

        // when
        underTest.ngOnInit();

        // then
        expect( mockCreativeService.getQuickLink ).toHaveBeenCalledWith(siteId, underTest.campaignId );
        expect( underTest.quickLinkUrl ).toBe(expectedQuickLinkUrl);
        expect( underTest.isCreativeLinksDisplay ).toBeFalsy();
    } );

    it( 'Method ngOnInit SHOULD not set quick link url WHEN campaign status is not approved', () => {
        // given
        const siteId = 101;
        const campaignId = '102';
        const campaign = new Campaign(siteId, campaignId);
        campaign.affiliationStatus = affiliationStatus.applying;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of(campaign) );
        spyOn( underTest, 'getDisplayDescription' ).and.stub();
        spyOn( underTest, 'removeCategoryRewardWithoutName').and.stub();
        spyOn( underTest, 'setCurrency' ).and.stub();
        spyOn( mockCreativeService, 'getQuickLink' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCreativeService.getQuickLink ).not.toHaveBeenCalled();
        expect( underTest.quickLinkUrl ).toBeUndefined();
        expect( underTest.isCreativeLinksDisplay ).toBeFalsy();
    } );
    
    it( 'Method ngOnInit SHOULD not set quick link url WHEN campaign status is approved and quick link is not active', () => {
        // given
        const siteId = 101;
        const campaignId = '102';
        const campaign = new Campaign(siteId, campaignId);
        campaign.affiliationStatus = affiliationStatus.approved;
        underTest.isQuickLinkAvailable = false;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of(campaign) );
        spyOn( underTest, 'getDisplayDescription' ).and.stub();
        spyOn( underTest, 'removeCategoryRewardWithoutName').and.stub();
        spyOn( underTest, 'setCurrency' ).and.stub();
        spyOn( mockCreativeService, 'getQuickLink' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCreativeService.getQuickLink ).not.toHaveBeenCalled();
        expect( underTest.quickLinkUrl ).toBeUndefined();
        expect( underTest.isCreativeLinksDisplay ).toBeFalsy();
    } );

    it( 'Method getDisplayDescription SHOULD return description WHEN localLanguageCode is lowercase of localCountyrCode and both descriptions are not empty string', () => {
        // given
        const localLanguageCode = 'id';
        const localCountryCode = 'ID';
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );

        const description = 'This is a local description.';
        const englishDescription = 'This is an english description.';

        // when
        const actual = underTest.getDisplayDescription( description, englishDescription );

        // then
        Assert.assertSame( description, actual );
    } );

    it( 'Method getDisplayDescription SHOULD return english description WHEN localLanguageCode is lowercase of localCountyrCode and discription is empy string', () => {
        // given
        const localLanguageCode = 'id';
        const localCountryCode = 'ID';
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );

        const description = '';
        const englishDescription = 'This is an english description.';

        // when
        const actual = underTest.getDisplayDescription( description, englishDescription );

        // then
        Assert.assertSame( englishDescription, actual );
    } );

    it( 'Method getDisplayDescription SHOULD return empty string WHEN languageCode is lowercase of localCountyrCode and both descriptions are empty string', () => {
        // given
        const localLanguageCode = 'id';
        const localCountryCode = 'ID';
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );

        const description = '';
        const englishDescription = '';

        // when
        const actual = underTest.getDisplayDescription( description, englishDescription );

        // then
        assertEmptyString( actual );
    } );

    it( 'Method getDisplayDescription SHOULD return english description WHEN languageCode is not lowercase of localCountyrCode and both descriptions are not empty string', () => {
        // given
        const localLanguageCode = 'jp';
        const localCountryCode = 'ID';
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );

        const description = 'This is a local description.';
        const englishDescription = 'This is an english description.';

        // when
        const actual = underTest.getDisplayDescription( description, englishDescription );

        // then
        Assert.assertSame( englishDescription, actual );
    } );

    it( 'Method getDisplayDescription SHOULD return description WHEN languageCode is not lowercase of localCountyrCode and english description is empty string', () => {
        // given
        const localLanguageCode = 'jp';
        const localCountryCode = 'ID';
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );

        const description = 'This is a description.';
        const englishDescription = '';

        // when
        const actual = underTest.getDisplayDescription( description, englishDescription );

        // then
        Assert.assertSame( description, actual );
    } );

    it( 'Method getDisplayDescription SHOULD return empty string WHEN languageCode is not lowercase of localCountyrCode and both descriptions are empty string', () => {
        // given
        const localLanguageCode = 'jp';
        const localCountryCode = 'ID';
        spyOn( underTest, 'getLocalCountryCode' ).and.returnValue( localCountryCode );
        spyOn( mockLocalStorageService, 'getStringItem' ).and.returnValue( localLanguageCode );

        const description = '';
        const englishDescription = '';

        // when
        const actual = underTest.getDisplayDescription( description, englishDescription );

        // then
        assertEmptyString( actual );
    } );

    it( 'Method setCurrency SHOULD set correct CurrencyCode WHEN API call is successful', () => {
        //given
        const expectedCurrencyCode = "THB";
        spyOn( mockPublisherAccountService, 'getCurrency' ).and.returnValue( Observable.of( expectedCurrencyCode ) );

        // when
        underTest.setCurrency();

        // then
        expect( mockPublisherAccountService.getCurrency ).toHaveBeenCalled();
        expect( underTest.currencyCode ).toBe( expectedCurrencyCode );
    } );

    it( 'Method showCreativeLinks SHOULD call correct method WHEN isSelected is true', () => {
        //given
        const isSelected: boolean = true;
        const translatedTitle = 'translatedTitle';
        const affiliateLink = 'affiliateLink';
        const trackingTemplate = 'trackingTemplate';
        const finalUrl = 'finalUrl';
        const quickLink: QuickLink = new QuickLink( affiliateLink, trackingTemplate, finalUrl, true );
        underTest.isCreativeLinksDisplay = false;
        underTest.quickLink = quickLink;
        spyOn( underTest, 'showFailedAlert' ).and.stub();
        spyOn( mockTranslateService, 'get' ).and.returnValue( Observable.of( translatedTitle ) );
        
        // when
        underTest.showCreativeLinks(isSelected);

        // then
        expect( underTest.showFailedAlert ).not.toHaveBeenCalled();
        expect( mockTranslateService.get ).toHaveBeenCalledWith('Affiliate Link');
        expect( underTest.isCreativeLinksDisplay ).toBeTruthy();
        expect( underTest.creativeLinks.affiliateLink ).toBe(affiliateLink);
        expect( underTest.creativeLinks.trackingTemplate ).toBe(trackingTemplate);
        expect( underTest.creativeLinks.finalUrl ).toBe(finalUrl);
        expect( underTest.creativeLinks.isGoogleAdsUrlsVisible ).toBeTruthy();
    } );

    it( 'Method showCreativeLinks SHOULD call correct method WHEN isSelected is false', () => {
        //given
        const isSelected: boolean = false;
        spyOn( underTest, 'showFailedAlert' ).and.stub();

        // when
        underTest.showCreativeLinks( isSelected );

        // then
        expect( underTest.showFailedAlert ).toHaveBeenCalled();
        expect( underTest.isCreativeLinksDisplay ).toBeFalsy();
    });

    it( 'Method showFailedAlert SHOULD set correct alertFailSwitch WHEN called', () => {
        //given
        const alertFailSwitch: boolean = false;
        underTest.alertFailSwitch = alertFailSwitch;
        const expectedAlertFailSwitch: boolean = true;

        // when
        underTest.showFailedAlert();

        // then
        expect( underTest.alertFailSwitch ).toBe(expectedAlertFailSwitch);
    } );

    it( 'Method apply SHOULD call setMessageAfterApplyCampaign only WHEN occurred error', () => {
        // given
        spyOn( underTest, 'setMessageAfterApplyCampaign' ).and.stub();
        spyOn( mockCampaignService, 'applyCampaignsAndGetResponseStatus' ).and.returnValue( Observable.throwError( "" ) );
        spyOn( underTest, 'isInvitationUrlPage' ).and.stub();

        // when
        underTest.apply();

        // then
        expect( underTest.isInvitationUrlPage ).not.toHaveBeenCalled();
        expect( underTest.setMessageAfterApplyCampaign ).toHaveBeenCalled();
    } );

    it( 'Method apply SHOULD set unknown to response message WHEN response status is not existing', () => {
        // given
        spyOn( underTest, 'setMessageAfterApplyCampaign' ).and.stub();
        spyOn( mockCampaignService, 'applyCampaignsAndGetResponseStatus' ).and.returnValue( Observable.of( null ) );
        spyOn( underTest, 'isInvitationUrlPage' ).and.stub();

        // when
        underTest.apply();

        // then
        expect( underTest.responseMessage ).toBe( "Failed to apply for an affiliation with the selected campaigns." );
        expect( underTest.isInvitationUrlPage ).not.toHaveBeenCalled();
        expect( underTest.setMessageAfterApplyCampaign ).not.toHaveBeenCalled();
    } );

    it( 'Method apply SHOULD call ngOnInit and setMessageAfterApplyCampaign WHEN page is not invitation url', () => {
        // given
        spyOn( underTest, 'setMessageAfterApplyCampaign' ).and.stub();
        spyOn( mockCampaignService, 'applyCampaignsAndGetResponseStatus' ).and.returnValue( Observable.of( 1 ) );
        spyOn( underTest, 'isInvitationUrlPage' ).and.returnValue( false );
        spyOn( underTest, 'ngOnInit' ).and.stub();

        // when
        underTest.apply();

        // then
        expect( underTest.setMessageAfterApplyCampaign ).toHaveBeenCalled();
        expect( underTest.ngOnInit ).toHaveBeenCalled();
    } );

    it( 'Method apply SHOULD call ngOnInit and setMessageAfterApplyCampaign WHEN campaign is not affiliated', () => {
        // given
        spyOn( underTest, 'setMessageAfterApplyCampaign' ).and.stub();
        spyOn( mockCampaignService, 'applyCampaignsAndGetResponseStatus' ).and.returnValue( Observable.of( 1 ) );
        spyOn( underTest, 'isInvitationUrlPage' ).and.returnValue( true );
        spyOn( underTest, 'ngOnInit' ).and.stub();
        spyOn( mockCampaignService, 'isAffiliated' ).and.returnValue( Observable.of( false ) );

        // when
        underTest.apply();

        // then
        expect( underTest.setMessageAfterApplyCampaign ).toHaveBeenCalled();
        expect( underTest.ngOnInit ).toHaveBeenCalled();
    } );

    it( 'Method apply SHOULD call reloadPage WHEN campaign is affiliated', () => {
        // given
        spyOn( underTest, 'setMessageAfterApplyCampaign' ).and.stub();
        spyOn( mockCampaignService, 'applyCampaignsAndGetResponseStatus' ).and.returnValue( Observable.of( 1 ) );
        spyOn( underTest, 'isInvitationUrlPage' ).and.returnValue( true );
        spyOn( underTest, 'ngOnInit' ).and.stub();
        spyOn( mockCampaignService, 'isAffiliated' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'reloadPage' ).and.stub();

        // when
        underTest.apply();

        // then
        expect( underTest.setMessageAfterApplyCampaign ).not.toHaveBeenCalled();
        expect( underTest.ngOnInit ).not.toHaveBeenCalled();
        expect( underTest.reloadPage ).toHaveBeenCalled();
    } );

    it( 'Method customize SHOULD call closeTabs and selectCampaign WHEN call', () => {
        // given
        spyOn(mockCampaignTabService, 'closeTabs').and.callThrough();
        spyOn(mockCampaignTabService, 'selectCampaign').and.callThrough();
        underTest.quickLink = new QuickLink();

        // when
        underTest.customize();

        // then
        expect( mockCampaignTabService.closeTabs ).toHaveBeenCalled();
        expect( mockCampaignTabService.selectCampaign ).toHaveBeenCalled();
    } );

    function assertEmptyString( actual: string ) {
        expect( actual ).not.toBeNull();
        expect( actual.length ).toBe( 0 );
    }
} );
