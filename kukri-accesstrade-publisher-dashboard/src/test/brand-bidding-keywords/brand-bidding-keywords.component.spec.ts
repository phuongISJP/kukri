import { BrandBiddingKeywordsComponent, FindCampaignDetailsRequest } from '../../app';
import { TestBed, inject } from '@angular/core/testing';
import {
    CampaignService,
    SiteService
} from '../../app';
import { Observable } from 'rxjs';
import { ActivatedRoute, Params } from '@angular/router';
import { Campaign, BrandBidding } from '../../app';
import { campaignStatus } from '../../app';

class MockCampaignService {
    getCampaignDetails( siteId: number, campaignId: number ): Observable<Campaign> { return null };
    getBrandBiddingKeywordsBy( campaignId: number ): Observable<BrandBidding> { return null };
}

class MockActivatedRoute {
    params: Observable<Params> = null;
}

class MockSiteService {
    getCurrentSiteId(): number { return null }
}

describe( 'BrandBiddingKeywordsComponent Test', () => {
    let underTest: BrandBiddingKeywordsComponent;
    const mockCampaignService = new MockCampaignService();
    let mockActivatedRoute = new MockActivatedRoute();
    const mockSiteService = new MockSiteService();
    const siteId: number = 1;
    const campaignId: number = 15;

    beforeEach(() => {
        mockActivatedRoute = {
                'params': Observable.from( [{ 'id': campaignId }] )
        };

        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
            ]
        });
    });

    beforeEach( inject( [ActivatedRoute, CampaignService, SiteService],
        ( activatedRoute: ActivatedRoute, campaignService: CampaignService, siteService: SiteService
        ) => {
            underTest = new BrandBiddingKeywordsComponent( activatedRoute, campaignService, siteService )
        }) );

    it( 'Method ngOnInit SHOULD call updateFailedMessageAndStatusBy method WHEN campaign status is terminated', () => {
        // given
        const campaign = new Campaign( 1, 'campaign-name' );
        campaign.campaignStatus = campaignStatus.terminated;
        underTest.conditions = new FindCampaignDetailsRequest( siteId, campaignId );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( campaign ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( underTest, 'updateFailedMessageAndStatusBy' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCampaignService.getCampaignDetails ).toHaveBeenCalledWith( underTest.conditions );
        expect( underTest.updateFailedMessageAndStatusBy ).toHaveBeenCalledWith( 'Currently campaign is terminated.' );
    } );

    it( 'Method ngOnInit SHOULD call findBrandBiddingKeywords method WHEN campaign status is running', () => {
        // given
        const campaign = new Campaign( 1, 'campaign-name' );
        campaign.campaignStatus = campaignStatus.running;
        underTest.conditions = new FindCampaignDetailsRequest( siteId, campaignId );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( campaign ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( underTest, 'findBrandBiddingKeywords' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCampaignService.getCampaignDetails ).toHaveBeenCalledWith( underTest.conditions );
        expect( underTest.findBrandBiddingKeywords ).toHaveBeenCalled();
    } );

    it( 'Method ngOnInit SHOULD call updateFailedMessageAndStatusBy method WHEN error in API call', () => {
        // given
        const campaign = new Campaign( 1, 'campaign-name' );
        campaign.campaignStatus = campaignStatus.running;
        const error = new Error();
        underTest.conditions = new FindCampaignDetailsRequest( siteId, campaignId );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.throw( error ) );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( siteId );
        spyOn( underTest, 'updateFailedMessageAndStatusBy' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCampaignService.getCampaignDetails ).toHaveBeenCalledWith( underTest.conditions);
        expect( underTest.updateFailedMessageAndStatusBy ).toHaveBeenCalledWith( 'Failed to show Brand Bidding keywords. Please try again.' );
    } );

    it( 'Method findBrandBiddingKeywords SHOULD set brandBiddingkeywords method WHEN API call is successful', () => {
        // given
        underTest.campaignId = campaignId;
        underTest.isLoading = true;
        underTest.brandBiddingKeywords = '';
        const brandBidding: BrandBidding= new BrandBidding( [ 'keyword1', 'keyword2' ] );
        spyOn( mockCampaignService, 'getBrandBiddingKeywordsBy' ).and.returnValue( Observable.of( brandBidding ) );

        // when
        underTest.findBrandBiddingKeywords();

        // then
        expect( mockCampaignService.getBrandBiddingKeywordsBy ).toHaveBeenCalledWith( campaignId );
        expect( underTest.brandBiddingKeywords ).toEqual('keyword1,keyword2');
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method findBrandBiddingKeywords SHOULD call updateFailedMessageAndStatusBy method WHEN API call is failed', () => {
        // given
        underTest.campaignId = campaignId;
        const error = new Error();
        spyOn( mockCampaignService, 'getBrandBiddingKeywordsBy' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'updateFailedMessageAndStatusBy' ).and.stub();

        // when
        underTest.findBrandBiddingKeywords();

        // then
        expect( mockCampaignService.getBrandBiddingKeywordsBy ).toHaveBeenCalledWith( campaignId );
        expect( underTest.updateFailedMessageAndStatusBy ).toHaveBeenCalledWith( 'Currently no protected keywords added for the campaign.' );
    } );

    it( 'Method updateFailedMessageAndStatusBy SHOULD update message and status When called', () => {
        // given
        const message: string = 'message';
        underTest.isFailed = false;
        underTest.isLoading = true;
        underTest.errorMessage = '';

        // when
        underTest.updateFailedMessageAndStatusBy( message );

        // then
        expect( underTest.isFailed ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.errorMessage ).toEqual( message );
    } );
});