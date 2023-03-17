import { ComponentFactoryResolver } from '@angular/core';
import { TestBed, inject } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
    Campaign,
    CampaignService,
    CampaignTabService,
    InvitationUrlComponent,
    ReferralService,
    SiteService
} from '../../../../app';
import { Observable, throwError, Subject } from 'rxjs';

class MockReferralService {
    upsertReferral(): Observable<boolean> {
        return null;
    }
    findReferralCampaignId() {};
};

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
    getCurrentSiteId():string {
        return '';
    };
}

class MockComponentFactoryResolver {
}

class MockRouter {
}

describe( 'InvitationUrlComponent Test', () => {
    let underTest: InvitationUrlComponent;
    const mockReferralService = new MockReferralService();
    const mockCampaignService = new MockCampaignService();
    const mockCampaignTabService = new MockCampaignTabService();
    const mockSiteService = new MockSiteService();
    const mockComponentFactoryResolver = new MockComponentFactoryResolver();
    const mockRouter = new MockRouter();

    const currentSiteId = 10;
    const referralCampaignId = 100;
    const campaignId = 123;
    const campaignName: string = 'campaignName';
    const campaign: Campaign = new Campaign(campaignId, campaignName);
    const error = new Error();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: ReferralService, useValue: mockReferralService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: CampaignTabService, useValue: mockCampaignTabService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: ComponentFactoryResolver, useValue: mockComponentFactoryResolver },
                { provide: Router, useValue: mockRouter }
            ]
        } );
    } );

    beforeEach( inject( [ReferralService, CampaignService, CampaignTabService, SiteService, ComponentFactoryResolver, Router],
        (
            referralService: ReferralService,
            campaignService: CampaignService,
            campaignTabService: CampaignTabService,
            siteService: SiteService,
            componentFactoryResolver: ComponentFactoryResolver,
            router: Router) => {
            underTest = new InvitationUrlComponent( referralService, campaignService, campaignTabService, siteService, componentFactoryResolver, router )
        }) );

    it( 'Method ngOnInit SHOULD set correct values and call correct methods WHEN finding referral campaign id and finding referral campaign is success', () => {
        // given
        campaign.campaignStatus = 'RUNNING';
        spyOn(underTest, 'initSubScription').and.stub();
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(currentSiteId);
        spyOn(mockReferralService, 'findReferralCampaignId').and.returnValue(Observable.of(referralCampaignId));
        spyOn(mockCampaignService, 'getCampaignDetails').and.returnValue(Observable.of(campaign));
        spyOn(underTest, 'showCampaign').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.campaign).toEqual(campaign);
        expect(underTest.isError).toBeFalsy();
        expect(underTest.isLoading).toBeFalsy();

        expect(underTest.initSubScription).toHaveBeenCalled();
        expect(underTest.showCampaign).toHaveBeenCalledWith(campaignId, campaignName);
    });

    it( 'Method ngOnInit SHOULD set correct values and call correct methods WHEN finding referral campaign is error', () => {
        // given
        spyOn(underTest, 'initSubScription').and.stub();
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(currentSiteId);
        spyOn(mockReferralService, 'findReferralCampaignId').and.returnValue(Observable.throw(error));
        spyOn(mockCampaignService, 'getCampaignDetails').and.stub();
        spyOn(underTest, 'showCampaign').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.isError).toBeTruthy();
        expect(underTest.isLoading).toBeFalsy();

        expect(underTest.initSubScription).toHaveBeenCalled();
        expect(mockCampaignService.getCampaignDetails).not.toHaveBeenCalled();
        expect(underTest.showCampaign).not.toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD set correct values and call correct methods WHEN finding campaign is error', () => {
        // given
        spyOn(underTest, 'initSubScription').and.stub();
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(currentSiteId);
        spyOn(mockReferralService, 'findReferralCampaignId').and.returnValue(Observable.of(referralCampaignId));
        spyOn(mockCampaignService, 'getCampaignDetails').and.returnValue(Observable.throw(error));
        spyOn(underTest, 'showCampaign').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.isError).toBeTruthy();

        expect(underTest.initSubScription).toHaveBeenCalled();
        expect(underTest.showCampaign).not.toHaveBeenCalled();
    });

    it( 'Method ngOnInit SHOULD set correct values and call correct methods WHEN campaign is not running status', () => {
        // given
        campaign.campaignStatus = 'PAUSED';
        spyOn(underTest, 'initSubScription').and.stub();
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(currentSiteId);
        spyOn(mockReferralService, 'findReferralCampaignId').and.returnValue(Observable.of(referralCampaignId));
        spyOn(mockCampaignService, 'getCampaignDetails').and.returnValue(Observable.of(campaign));
        spyOn(underTest, 'showCampaign').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.isError).toBeFalsy();
        expect(underTest.isLoading).toBeFalsy();
        expect(underTest.initSubScription).toHaveBeenCalled();
        expect(underTest.showCampaign).not.toHaveBeenCalled();
    });
} );