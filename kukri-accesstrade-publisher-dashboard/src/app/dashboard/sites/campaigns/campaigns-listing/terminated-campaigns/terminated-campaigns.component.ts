import { Component, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import {
    CampaignListPayload,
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
import {
    loadListTerminatedCampaigns
} from '../../../../../store/actions/campaigns.actions';

@Component( {
    selector: 'app-terminated-campaigns',
    templateUrl: './../campaigns-listing-tab.component.html',
    styleUrls: ['../campaigns-listing.component.scss']
} )
export class TerminatedCampaignsComponent extends BaseCampaignsListingComponent implements OnDestroy {

    campaignType = 'terminatedCampaignCount';
    readonly campaignDetailsPath: string = campaignDetailsPath;

    constructor( protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected route: ActivatedRoute,
                 protected router: Router,
                 protected creativeService: CreativeService,
                 protected localStorageService: LocalStorageService,
                 protected viewportScroller: ViewportScroller,
                 protected store: Store<AppState>,
                 protected publisherAccountService: PublisherAccountService,
    ) {
        super( campaignService, siteService, route, router, creativeService, localStorageService, viewportScroller, store, publisherAccountService );
    }

    ngOnDestroy() {
        this.subscriptions.forEach( subscription => subscription.unsubscribe() );
    }

    loadCampaigns( isLoadingMore?: boolean ) {
        this.hasMultipleCampaignGroup = false;
        this.selectedTabName = campaignTabName.terminated;
        this.campaignTabDescription = campaignTabDescription.terminated;
        this.store.dispatch( loadListTerminatedCampaigns
        ( new CampaignListPayload( this.conditions, isLoadingMore ) ) );
    }
}
