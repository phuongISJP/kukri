import { Location } from "@angular/common";
import { Observable } from "rxjs/Rx";
import { of } from "rxjs/index";
import { inject, TestBed } from '@angular/core/testing';
import {
    Campaign,
    CampaignService,
    CountryService,
    PublisherAccountService,
    ReferralService,
    Site,
    SiteService
} from "src/app/shared";
import { ReferralCampaignComponent } from "src/app/dashboard/account/referral-campaign/referral-campaign.component";

class MockSiteService {

    getCurrentSiteId(): number {
        return 0;
    }
}

class MockPublisherAccountService {

    getHashedPublisherId(): Observable<string> {
        return of( "" );
    }

    getCurrency(): Observable<string> {
        return of( "" );
    }
}

class MockCountryService {

    getPublisherCountryCode() {
        return of( "" )
    }
}

class MockCampaignService {

    isAffiliated(): Observable<boolean> {
        return of( false );
    }

    applyCampaigns( siteId: number, campaignId: number[] ): Observable<string> {
        return of( "" );
    }

    getCampaignDetails( siteId: number, campaignId: number ): Observable<string> {
        return of( "" );
    }
}

class MockReferralService {

    findReferralCampaignId(): Observable<number> {
        return of( 0 );
    }

    upsertReferral(): Observable<any> {
        return of( "" );
    }
}

class MockLocation {

}

describe( 'ReferralCampaignComponent', () => {
    let underTest: ReferralCampaignComponent;
    const threwError = Observable.throwError( "error occurred" );
    const mockSiteService: MockSiteService = new MockSiteService();
    const mockPublisherAccountService: MockPublisherAccountService = new MockPublisherAccountService();
    const mockCountryService: MockCountryService = new MockCountryService();
    const mockCampaignService: MockCampaignService = new MockCampaignService();
    const mockReferralService: MockReferralService = new MockReferralService();
    const mockLocation: MockLocation = new MockLocation();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                {
                    provide: PublisherAccountService,
                    useValue: mockPublisherAccountService
                },
                { provide: CountryService, useValue: mockCountryService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: ReferralService, useValue: mockReferralService },
                { provide: Location, useValue: mockLocation }
            ]
        } );
    } );

    beforeEach(
        inject(
            [
                SiteService,
                PublisherAccountService,
                CountryService,
                CampaignService,
                ReferralService,
                Location
            ],
            ( siteService: SiteService,
              publisherAccountService: PublisherAccountService,
              countryService: CountryService,
              campaignService: CampaignService,
              referralService: ReferralService,
              location: Location ) => {
                underTest = new ReferralCampaignComponent( siteService,
                    publisherAccountService,
                    countryService,
                    campaignService,
                    referralService,
                    location );
            } )
    );

    beforeEach( () => {
        spyOn( underTest, 'showLoader' ).and.stub();
        spyOn( underTest, 'hideLoader' ).and.stub();
    } );
    it( "Method ngOnInit SHOULD call initializeReferralCampaign WHEN called", () => {
        // given
        spyOn( underTest, 'initializeReferralCampaign' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initializeReferralCampaign ).toHaveBeenCalled();
    } );

    it( "Method onSocialMediaChanged SHOULD set correct siteId and call correct method WHEN called", () => {
        // given
        let site = new Site( 123, "name" );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( 0 );
        spyOn( underTest, 'generateAffiliation' ).and.stub();

        // when
        underTest.onSocialMediaChanged( site );

        // then
        expect( underTest.generateAffiliation ).toHaveBeenCalled();
        expect( underTest.siteId ).toBe( site.id.toString() )
    } );

    it( "Method initializeReferralCampaign SHOULD set correct referral campaign id and call correct methods WHEN called", () => {
        // given
        let expectedCampaignId = 123;
        spyOn( underTest, 'generateAffiliation' ).and.stub();
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValues( of( expectedCampaignId ) );

        // when
        underTest.initializeReferralCampaign();

        // then
        expect( underTest.referralCampaignId ).toBe( expectedCampaignId );
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.generateAffiliation ).toHaveBeenCalled();
    } );

    it( "Method initializeReferralCampaign SHOULD not call generateAffiliation WHEN findReferralCampaignId throws and error", () => {
        // given
        spyOn( underTest, 'generateAffiliation' ).and.stub();
        spyOn( mockReferralService, 'findReferralCampaignId' ).and.returnValues( Observable.throwError( "error occurred" ) );

        // when
        underTest.initializeReferralCampaign();

        // then
        expect( underTest.showLoader ).toHaveBeenCalled();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.generateAffiliation ).not.toHaveBeenCalled();
    } );

    it( "Method generateAffiliation SHOULD call getCampaignDetails and do not call applyCampaigns method WHEN isAffiliated returns true", () => {
        // given
        spyOn( mockCampaignService, 'isAffiliated' ).and.returnValues( of( "true" ) );
        spyOn( mockCampaignService, 'applyCampaigns' ).and.stub();
        spyOn( underTest, 'getCampaignDetails' ).and.stub();

        // when
        underTest.generateAffiliation();

        // then
        expect( underTest.isAffiliated ).toBeTruthy();
        expect( underTest.getCampaignDetails ).toHaveBeenCalled();
        expect( mockCampaignService.applyCampaigns ).not.toHaveBeenCalled();
    } );

    it( "Method generateAffiliation SHOULD call applyCampaigns WHEN isAffiliated returns false", () => {
        // given
        spyOn( mockCampaignService, 'isAffiliated' ).and.returnValues( of( false ) );
        spyOn( mockCampaignService, 'applyCampaigns' ).and.returnValues( of( "OK" ) );
        spyOn( underTest, 'getCampaignDetails' ).and.stub();

        // when
        underTest.generateAffiliation();

        // then
        expect( underTest.isAffiliated ).toBeTruthy();
        expect( underTest.getCampaignDetails ).toHaveBeenCalled();
        expect( mockCampaignService.applyCampaigns ).toHaveBeenCalled();
    } );

    it( "Method generateAffiliation SHOULD not call applyCampaigns WHEN isAffiliated throws an error", () => {
        // given
        spyOn( mockCampaignService, 'isAffiliated' ).and.returnValues( threwError );
        spyOn( mockCampaignService, 'applyCampaigns' ).and.stub();
        spyOn( underTest, 'getCampaignDetails' ).and.stub();

        // when
        underTest.generateAffiliation();

        // then
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.getCampaignDetails ).not.toHaveBeenCalled();
        expect( mockCampaignService.applyCampaigns ).not.toHaveBeenCalled();
    } );

    it( "Method generateAffiliation SHOULD not call getCampaignDetails WHEN applyCampaigns throws an error", () => {
        // given
        spyOn( mockCampaignService, 'isAffiliated' ).and.returnValues( of( false ) );
        spyOn( mockCampaignService, 'applyCampaigns' ).and.returnValues( threwError );
        spyOn( underTest, 'getCampaignDetails' ).and.stub();

        // when
        underTest.generateAffiliation();

        // then
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.getCampaignDetails ).not.toHaveBeenCalled();
    } );

    it( "Method getCampaignDetails SHOULD not call getCampaignDetails WHEN underTest has not null campaignDetails", () => {
        // given
        underTest.campaignDetails = new Campaign( 123, "name" );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.stub();
        spyOn( underTest, 'setReferralLink' ).and.stub();
        spyOn( underTest, 'setCurrency' ).and.stub();
        spyOn( underTest, 'setShowCaseContent' ).and.stub();

        // when
        underTest.getCampaignDetails();

        // then
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( mockCampaignService.getCampaignDetails ).not.toHaveBeenCalled();
        expect( underTest.setReferralLink ).toHaveBeenCalled();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.setShowCaseContent ).not.toHaveBeenCalled();
    } );

    it( "Method getCampaignDetails SHOULD call getCampaignDetails and set correct campaignDetails WHEN underTest does not have valid campaignDetails", () => {
        // given
        underTest.campaignDetails = null;
        let campaignDetails = new Campaign( 123, "name" );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValues( of( campaignDetails ) );
        spyOn( underTest, 'setReferralLink' ).and.stub();
        spyOn( underTest, 'setCurrency' ).and.stub();
        spyOn( underTest, 'setShowCaseContent' ).and.stub();

        // when
        underTest.getCampaignDetails();

        // then
        expect( underTest.campaignDetails ).toBe( campaignDetails );
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.setReferralLink ).toHaveBeenCalled();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.setShowCaseContent ).toHaveBeenCalled();
    } );

    it( "Method getCampaignDetails SHOULD call getCampaignDetails and set correct campaignDetails WHEN getCampaignDetails throws an error", () => {
        // given
        underTest.campaignDetails = null;
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValues( threwError );
        spyOn( underTest, 'setReferralLink' ).and.stub();
        spyOn( underTest, 'setCurrency' ).and.stub();
        spyOn( underTest, 'setShowCaseContent' ).and.stub();

        // when
        underTest.getCampaignDetails();

        // then
        expect( underTest.campaignDetails ).toBeNull();
        expect( underTest.hideLoader ).toHaveBeenCalled();
        expect( underTest.setReferralLink ).toHaveBeenCalled();
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.setShowCaseContent ).not.toHaveBeenCalled();
    } );

    it( "Method setReferralLink SHOULD set correct influencerInvitationLinkUrl WHEN called", () => {
        // given
        underTest.influencerInvitationLinkUrl = null;
        const hashedPublisherId = 'hashedPublisherId';
        const referralLink = 'referralLink';
        spyOn( mockCountryService, 'getPublisherCountryCode' ).and.returnValues( of( "ID" ) );
        spyOn( underTest, 'generateInfluencerInvitationLinkUrl' ).and.returnValue( referralLink );
        spyOn( underTest, 'setCurrency' ).and.stub();
        spyOn( mockPublisherAccountService, 'getHashedPublisherId' ).and.returnValue( of( hashedPublisherId ) );

        // when
        underTest.setReferralLink();

        // then
        expect( underTest.influencerInvitationLinkUrl ).toBe( referralLink );
        expect( underTest.generateInfluencerInvitationLinkUrl ).toHaveBeenCalledWith( "id", encodeURIComponent( hashedPublisherId ) );
    } );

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
    } );

    it( 'Method appendParametersForInfluencerReferral SHOULD return correct data WHEN called', () => {
        // given
        const hashedPublisherId = 'hashedPublisherId';
        const countryCode = 'SG';
        const expected = 'country=sg&referral_id=hashedPublisherId';

        // when
        let actual = underTest.appendParametersForInfluencerReferral( countryCode, hashedPublisherId );

        // then
        expect( expected ).toEqual( actual );
    } );

    it( 'Method setCurrency SHOULD set correct currency WHEN called', () => {
        // given
        underTest.currencyCode = null;
        const expected = "MYR";
        spyOn( mockPublisherAccountService, 'getCurrency' ).and.returnValue( of( expected ) );

        // when
        underTest.setCurrency();

        // then
        expect( expected ).toEqual( underTest.currencyCode );
    } );

    it( 'Method onCopy SHOULD call showCopiedAlert WHEN isCopied is true and upsert referral id successfully', () => {
        // given
        spyOn( mockReferralService, 'upsertReferral' ).and.returnValue( of( true ) );
        spyOn( underTest, 'copyLink' ).and.stub();

        //when
        underTest.onCopy( true );

        //then
        expect( underTest.copyLink ).toHaveBeenCalledWith( true );
    } );

    it( 'Method setShowCaseContent SHOULD set correct showCaseContent WHEN campaign details description is longer than maxContentLengthNeedToShowMoreLess', () => {
        // given
        underTest.showCaseContent = "";
        underTest.campaignDetails = new Campaign( 123, "name" );
        underTest.campaignDetails.description = "123456789";
        underTest.maxContentLengthNeedToShowMoreLess = 5;
        let expected: string = "12345";
        spyOn( mockReferralService, 'upsertReferral' ).and.returnValue( of( true ) );
        spyOn( underTest, 'copyLink' ).and.stub();

        //when
        underTest.setShowCaseContent();

        //then
        expect( underTest.showCaseContent ).toBe( expected );
    } );

    it( 'Method setShowCaseContent SHOULD set correct showCaseContent WHEN campaign details description is not longer than maxContentLengthNeedToShowMoreLess', () => {
        // given
        underTest.showCaseContent = "";
        underTest.campaignDetails = new Campaign( 123, "name" );
        underTest.campaignDetails.description = "123456789";
        underTest.maxContentLengthNeedToShowMoreLess = 10;
        spyOn( mockReferralService, 'upsertReferral' ).and.returnValue( of( true ) );
        spyOn( underTest, 'copyLink' ).and.stub();

        //when
        underTest.setShowCaseContent();

        //then
        expect( underTest.showCaseContent ).toBe( "" );
    } );
} );
