import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import {
    campaignDetailsPath,
    CampaignListPayload,
    CampaignService,
    campaignTabDescription,
    campaignTabName,
    CreativeService,
    LocalStorageService, PublisherAccountService,
    SiteService
} from '../../../../../shared';
import { BaseCampaignsListingComponent } from '../base-campaigns-listing.component';
import { Store } from '@ngrx/store';
import { AppState } from '../../../../../store/app.state';
import {
    loadListUnaffiliatedCampaigns
} from '../../../../../store/actions/campaigns.actions';

@Component( {
    selector: 'app-available-campaigns',
    templateUrl: './../campaigns-listing-tab.component.html',
    styleUrls: ['./../campaigns-listing.component.scss']
} )
export class AvailableCampaignsComponent extends BaseCampaignsListingComponent implements OnInit, OnDestroy {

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

    ngOnDestroy() {
        this.subscriptions.forEach( subscription => subscription.unsubscribe() );
    }

    loadCampaigns(isLoadingMore?: boolean) {
        this.hasMultipleCampaignGroup = false;
        this.selectedTabName = campaignTabName.available;
        this.campaignTabDescription = campaignTabDescription.available;
        this.store.dispatch( loadListUnaffiliatedCampaigns( new CampaignListPayload( this.conditions, isLoadingMore) ) );
    }
}
