import { Component, DoCheck, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import {
    campaignGroupName,
    CampaignService,
    campaignTabDescription,
    campaignTabName,
    CreativeService,
    LocalStorageService,
    SiteService,
    campaignDetailsPath, PublisherAccountService
} from '../../../../../shared';
import { BaseCampaignsListingComponent } from '../base-campaigns-listing.component';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../../store/app.state';
import { loadRecommendedCampaigns } from '../../../../../store/actions/campaigns.actions';

@Component( {
    selector: 'app-recommended-campaigns',
    templateUrl: './../campaigns-listing-tab.component.html',
    styleUrls: ['./../campaigns-listing.component.scss']
} )
export class RecommendedCampaignsComponent extends BaseCampaignsListingComponent implements DoCheck, OnDestroy {

    campaignType = 'unaffiliatedCampaignCount';
    readonly campaignDetailsPath: string = campaignDetailsPath;

    constructor( protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected route: ActivatedRoute,
                 protected router: Router,
                 protected creativeService: CreativeService,
                 protected localStorageService: LocalStorageService,
                 protected viewportScroller: ViewportScroller,
                 protected store: Store<AppState>,
                 protected publisherAccountService: PublisherAccountService ) {
        super( campaignService, siteService, route, router, creativeService, localStorageService, viewportScroller, store, publisherAccountService );
    }

    loadCampaigns() {
        this.hasMultipleCampaignGroup = true;
        this.selectedTabName = campaignTabName.recommended;
        this.campaignTabDescription = campaignTabDescription.available;
        this.store.dispatch( loadRecommendedCampaigns( this.conditions ) );
    }

    ngDoCheck() {
        this.doSwitchTutorial();
    }

    ngOnDestroy() {
        this.subscriptions.forEach( subscription => subscription.unsubscribe() );
    }

    isForTutorial( groupName: string, first: boolean ) {
        return groupName == campaignGroupName.featureCampaign && first;
    }

    isCampaignStillAvailable() {
        return false;
    }
}
