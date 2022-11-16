import { ComponentFactoryResolver, ViewContainerRef } from '@angular/core';
import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import {
    InvitationUrlComponent,
    PublisherAccountService,
    ReferralService,
    CountryService,
    SiteService,
    CampaignService,
    CampaignTabService
} from '../../../../app';
import { Campaign } from '../../../../app/shared/models';
import { Observable, throwError, Subject } from 'rxjs';

class MockReferralService {
    upsertReferral(): Observable<boolean> {
        return null;
    }
    findReferralCampaignId() {};
};

class MockPublisherAccountService {
    getHashedPublisherId(): Observable<string> {
        return null;
    }
}

class MockCountryService {
    getPublisherCountryCode(): Observable<string> {
        return null;
    }
}

class MockCampaignService {
    getCampaignDetails() {};
    isAffiliated() {};
    findCampaignStatus() {};
    isEnabledInfluencerReferral() {};
}

class MockCampaignTabService {
    selectedCampaign: Observable<any> = Observable.of("");;
    closedTabs: Observable<any> = Observable.of("");
}

class MockSiteService {
    getCurrentSiteId() {};
}

class MockComponentFactoryResolver {
}

class MockViewContainerRef {
}

class MockActivatedRoute {
}

class MockRouter {
}

describe( 'InvitationUrlComponent Test', () => {
    let underTest: InvitationUrlComponent;
    const mockReferralService = new MockReferralService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockCountryService = new MockCountryService();
    const mockCampaignService = new MockCampaignService();
    const mockCampaignTabService = new MockCampaignTabService();
    const mockSiteService = new MockSiteService();
    const mockComponentFactoryResolver = new MockComponentFactoryResolver();
    const mockViewContainerRef = new MockViewContainerRef();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockRouter = new MockRouter();
    
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ReferralService, useValue: mockReferralService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CampaignTabService, useValue: mockCampaignTabService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: ComponentFactoryResolver, useValue: mockComponentFactoryResolver },
                { provide: ViewContainerRef, useValue: mockViewContainerRef },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: Router, useValue: mockRouter }
            ]
        } );
    } );

    beforeEach( inject( [ReferralService, PublisherAccountService, CountryService, CampaignService, CampaignTabService, SiteService, ComponentFactoryResolver, ActivatedRoute],
        ( referralService: ReferralService,
            publisherAccountService: PublisherAccountService,
            countryService: CountryService, campaignService: CampaignService,
            campaignTabService: CampaignTabService, siteService: SiteService,
            componentFactoryResolver: ComponentFactoryResolver,
            route: ActivatedRoute,
            router: Router) => {
            underTest = new InvitationUrlComponent( referralService, publisherAccountService, countryService, campaignService, campaignTabService, siteService, componentFactoryResolver, route, router )
        }) );

    it( 'Method ngOnInit SHOULD set correct invitationLinkUrl WHEN get hashed publisher id successfully', () => {
        // given
        const currentSiteId = 10;
        const referralCampaignId = 100;
        const campaign: Campaign = new Campaign(1, 'name');
        const hashedPublisherId = 'hashedPublisherId';
        const countryCode = 'MY';
        const currentUrl = 'http://localhost:4200';
        const appendParameterUrl = 'country=my&referral_id=hashedPublisherId';
        const expectedPublisherInvitationLinkUrl = 'http://localhost:4200/#/sign-up?country=my&referral_id=hashedPublisherId';
        const expectedInfluencerInvitationLinkUrl = 'http://localhost:5202/#/sign-in?country=my&referral_id=hashedPublisherId';
        
        spyOn( underTest, 'initSubScription' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValue( Observable.of( referralCampaignId ) );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( campaign ) );
        spyOn( mockCampaignService, 'isAffiliated' ).and.returnValue( Observable.of( true ) );
        spyOn( mockCampaignService, 'findCampaignStatus' ).and.returnValue( Observable.of( 'RUNNING' ) );
        spyOn( mockCampaignService, 'isEnabledInfluencerReferral' ).and.returnValue( Observable.of( true ) );
        spyOn( mockCountryService, 'getPublisherCountryCode' ).and.returnValue( Observable.of( countryCode ) );
        spyOn( mockPublisherAccountService, 'getHashedPublisherId' ).and.returnValue( Observable.of( hashedPublisherId ) );
        spyOn( underTest, 'generatePublisherInvitationLinkUrl' ).and.returnValue( expectedPublisherInvitationLinkUrl );
        spyOn( underTest, 'generateInfluencerInvitationLinkUrl' ).and.returnValue( expectedInfluencerInvitationLinkUrl );
        spyOn( underTest, 'checkAlertAffiliatedSwitch' );
        spyOn( underTest, 'showFailedAlert' );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.campaign ).toEqual( campaign );
        expect( underTest.isAffiliated ).toBeTruthy();
        expect( underTest.publisherInvitationLinkUrl ).toBe( expectedPublisherInvitationLinkUrl );
        expect( underTest.influencerInvitationLinkUrl ).toBe( expectedInfluencerInvitationLinkUrl );
        expect( underTest.generatePublisherInvitationLinkUrl ).toHaveBeenCalledWith( 'my', hashedPublisherId );
        expect( underTest.checkAlertAffiliatedSwitch ).toHaveBeenCalled();
        expect( underTest.showFailedAlert ).not.toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD call showFailedAlert method WHEN occurred error with generation invitation link url', () => {
        // given
        const currentSiteId = 10;
        const referralCampaignId = 100;
        const campaign: Campaign = new Campaign(1, 'name');
        const hashedPublisherId = 'hashedPublisherId';
        const countryCode = 'MY';
        spyOn( underTest, 'initSubScription' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValue( Observable.of( referralCampaignId ) );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( campaign ) );
        spyOn( mockCampaignService, 'isAffiliated' ).and.returnValue( Observable.of( true ) );
        spyOn( mockCampaignService, 'findCampaignStatus' ).and.returnValue( Observable.of( 'RUNNING' ) );
        spyOn( mockCampaignService, 'isEnabledInfluencerReferral' ).and.returnValue( Observable.of( true ) );
        spyOn( mockCountryService, 'getPublisherCountryCode' ).and.returnValue( Observable.of( countryCode ) );
        spyOn( mockPublisherAccountService, 'getHashedPublisherId' ).and.returnValue( Observable.throwError("") );
        spyOn( underTest, 'generatePublisherInvitationLinkUrl' );
        spyOn( underTest, 'generateInfluencerInvitationLinkUrl' );
        spyOn( underTest, 'showFailedAlert' );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.campaign ).toEqual( campaign );
        expect( underTest.isAffiliated ).toBeTruthy();
        expect( underTest.generatePublisherInvitationLinkUrl ).not.toHaveBeenCalledWith( 'my', hashedPublisherId );
        expect( underTest.generateInfluencerInvitationLinkUrl ).not.toHaveBeenCalled();
        expect( underTest.showFailedAlert ).toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD not generate invitation link url WHEN campaign is not running status', () => {
        // given
        const currentSiteId = 10;
        const referralCampaignId = 100;
        const campaign: Campaign = new Campaign(1, 'name');
        spyOn( underTest, 'initSubScription' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValue( Observable.of( referralCampaignId ) );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( campaign ) );
        spyOn( mockCampaignService, 'isAffiliated' ).and.returnValue( Observable.of( true ) );
        spyOn( mockCampaignService, 'findCampaignStatus' ).and.returnValue( Observable.of( 'PAUSED' ) );
        spyOn( mockCampaignService, 'isEnabledInfluencerReferral' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'generatePublisherInvitationLinkUrl' );
        spyOn( underTest, 'generateInfluencerInvitationLinkUrl' );
        spyOn( underTest, 'showFailedAlert' );

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.campaign ).toBeUndefined();
        expect( underTest.isAffiliated ).toBeUndefined();
        expect( underTest.generatePublisherInvitationLinkUrl ).not.toHaveBeenCalled();
        expect( underTest.generateInfluencerInvitationLinkUrl ).not.toHaveBeenCalled();
        expect( underTest.showFailedAlert ).not.toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD not generate invitation link url WHEN publisher is not affiliated', () => {
        // given
        const currentSiteId = 10;
        const referralCampaignId = 100;
        const campaign: Campaign = new Campaign(1, 'name');
        spyOn( underTest, 'initSubScription' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( currentSiteId );
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValue( Observable.of( referralCampaignId ) );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( campaign ) );
        spyOn( mockCampaignService, 'isAffiliated' ).and.returnValue( Observable.of( false ) );
        spyOn( mockCampaignService, 'findCampaignStatus' ).and.returnValue( Observable.of( 'RUNNING' ) );
        spyOn( mockCampaignService, 'isEnabledInfluencerReferral' ).and.returnValue( Observable.of( false ) );
        spyOn( underTest, 'generatePublisherInvitationLinkUrl' );
        spyOn( underTest, 'generateInfluencerInvitationLinkUrl' );
        spyOn( underTest, 'showFailedAlert' );
        spyOn( underTest, 'showCampaign');

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.campaign ).toEqual( campaign );
        expect( underTest.isAffiliated ).toBeFalsy();
        expect( underTest.showCampaign ).toHaveBeenCalled();
        expect( underTest.generatePublisherInvitationLinkUrl ).not.toHaveBeenCalled();
        expect( underTest.generateInfluencerInvitationLinkUrl ).not.toHaveBeenCalled();
        expect( underTest.showFailedAlert ).not.toHaveBeenCalled();
    });

    it( 'Method generatePublisherInvitationLinkUrl SHOULD return correct url WHEN isProductionGlobalDashboard is true', () => {
        // given
        const hashedPublisherId = 'hashedPublisherId';
        const countryCode = 'sg';
        const appendParameterUrl = 'country=sg&referral_id=hashedPublisherId';
        const currentUrl = 'http://localhost:4200';
        const expected = 'https://pub.accesstrade.global/#/sign-up?country=sg&referral_id=hashedPublisherId';
        spyOn( underTest, 'getCurrentUrl' ).and.returnValue( currentUrl );
        spyOn( underTest, 'isProductionGlobalDashboard' ).and.returnValue( true );
        spyOn( underTest, 'appendParameters' ).and.returnValue( appendParameterUrl );

        // when
        let actual = underTest.generatePublisherInvitationLinkUrl( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
        expect( underTest.isProductionGlobalDashboard ).toHaveBeenCalled();
        expect( underTest.appendParameters ).toHaveBeenCalledWith( countryCode, hashedPublisherId );
    });

    it( 'Method generatePublisherInvitationLinkUrl SHOULD return correct url WHEN isProductionGlobalDashboard is false', () => {
        // given
        const hashedPublisherId = 'hashedPublisherId';
        const countryCode = 'id';
        const appendParameterUrl = 'country=sg&referral_id=hashedPublisherId';
        const currentUrl = 'http://localhost:4200';
        const expected = 'http://localhost:4200/#/sign-up?country=sg&referral_id=hashedPublisherId';
        spyOn( underTest, 'getCurrentUrl' ).and.returnValue( currentUrl );
        spyOn( underTest, 'isProductionGlobalDashboard' ).and.returnValue( false );
        spyOn( underTest, 'appendParameters' ).and.returnValue( appendParameterUrl );

        // when
        let actual = underTest.generatePublisherInvitationLinkUrl( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
        expect( underTest.isProductionGlobalDashboard ).toHaveBeenCalled();
        expect( underTest.appendParameters ).toHaveBeenCalledWith( countryCode, hashedPublisherId );
    });

    it( 'Method generateInfluencerInvitationLinkUrl SHOULD return correct url WHEN called', () => {
        // given
        const hashedPublisherId = 'hashedPublisherId';
        const countryCode = 'sg';
        const appendParameterUrl = 'country=sg&referral_id=hashedPublisherId';
        const influencerDashboardUrl = 'https://localhost:5202';
        const expected = 'https://localhost:5202/#/sign-in?country=sg&referral_id=hashedPublisherId';
        spyOn( underTest, 'getInfluencerDashboardUrl' ).and.returnValue( influencerDashboardUrl );
        spyOn( underTest, 'appendParametersForInfluencerReferral' ).and.returnValue( appendParameterUrl );

        // when
        let actual = underTest.generateInfluencerInvitationLinkUrl( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
        expect( underTest.appendParametersForInfluencerReferral ).toHaveBeenCalledWith( countryCode, hashedPublisherId );
    });

    it( 'Method appendParameters SHOULD return parameter with country code WHEN isCountrySelectionEnabled is true', () => {
        // given
        const hashedPublisherId = 'hashedPublisherId';
        const countryCode = 'SG';
        const expected = 'country=sg&referral_id=hashedPublisherId';
        spyOn( underTest, 'isCountrySelectionEnabled' ).and.returnValue( true );

        // when
        let actual = underTest.appendParameters( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
    });

    it( 'Method appendParametersForInfluencerReferral SHOULD return correct data WHEN called', () => {
        // given
        const hashedPublisherId = 'hashedPublisherId';
        const countryCode = 'SG';
        const expected = 'country=sg&referral_id=hashedPublisherId';

        // when
        let actual = underTest.appendParametersForInfluencerReferral( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
    });

    it( 'Method appendParameters SHOULD return parameter without country code WHEN isCountrySelectionEnabled is false', () => {
        // given
        const hashedPublisherId = 'hashedPublisherId';
        const countryCode = 'TH';
        const expected = 'referral_id=hashedPublisherId';
        spyOn( underTest, 'isCountrySelectionEnabled' ).and.returnValue( false );

        // when
        let actual = underTest.appendParameters( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
    });

    it( 'Method onCopy SHOULD call showCopiedAlert WHEN isCopied is true and upsert referral id successfully', () => {
        // given
        spyOn( mockReferralService, 'upsertReferral' ).and.returnValue( Observable.of( true ) );
        spyOn( underTest, 'showCopiedAlert' );
        spyOn( underTest, 'showFailedAlert' );

        //when
        underTest.onCopy( true );

        //then
        expect( underTest.showCopiedAlert ).toHaveBeenCalled();
        expect( underTest.showFailedAlert ).not.toHaveBeenCalled();
    } );

    it( 'Method onCopy SHOULD call showFailedAlert WHEN isCopied is true and fail to upsert referral id', () => {
        // given
        spyOn( mockReferralService, 'upsertReferral' ).and.returnValue( throwError( new Error() ) );
        spyOn( underTest, 'showCopiedAlert' );
        spyOn( underTest, 'showFailedAlert' );

        //when
        underTest.onCopy( true );

        //then
        expect( underTest.showCopiedAlert ).not.toHaveBeenCalled();
        expect( underTest.showFailedAlert ).toHaveBeenCalled();
    } );

    it( 'Method onCopy SHOULD call showFailedAlert WHEN isCopied is false', () => {
        //given
        spyOn( mockReferralService, 'upsertReferral' );
        spyOn( underTest, 'showCopiedAlert' );
        spyOn( underTest, 'showFailedAlert' );

        //when
        underTest.onCopy( false );

        //then
        expect( mockReferralService.upsertReferral ).not.toHaveBeenCalled();
        expect( underTest.showCopiedAlert ).not.toHaveBeenCalled();
        expect( underTest.showFailedAlert ).toHaveBeenCalled();
    } );
} );