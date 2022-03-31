import { BrandBiddingKeywordsComponent } from '../../app';
import { TestBed, inject } from '@angular/core/testing';
import {
    CampaignService,
    SiteService
} from '../../app';
import { Observable } from 'rxjs';
import { ActivatedRoute, Params } from '@angular/router';

class MockCampaignService {
}

class MockActivatedRoute {
}

class MockSiteService {
}

describe( 'BrandBiddingKeywordsComponent Test', () => {
    let underTest: BrandBiddingKeywordsComponent;
    const mockCampaignService = new MockCampaignService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockSiteService = new MockSiteService();

    beforeEach(() => {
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

});