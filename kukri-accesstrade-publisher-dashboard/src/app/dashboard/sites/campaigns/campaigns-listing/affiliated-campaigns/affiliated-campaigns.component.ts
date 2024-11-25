import { Component, DoCheck, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import {
    CampaignListPayload,
    CampaignService,
    campaignTabDescription,
    campaignTabName,
    CreativeService,
    LocalStorageService,
    SiteService
} from '../../../../../shared';
import { BaseCampaignsListingComponent } from '../base-campaigns-listing.component';
import { AppState } from '../../../../../store/app.state';
import { Store } from '@ngrx/store';
import { loadListAffiliatedCampaigns } from '../../../../../store/actions/campaigns.actions';

@Component( {
    selector: 'app-affiliated-campaigns',
    templateUrl: './../campaigns-listing-tab.component.html',
    styleUrls: ['./../campaigns-listing.component.css']
} )
export class AffiliatedCampaignsComponent extends BaseCampaignsListingComponent implements DoCheck, OnDestroy {

    campaignType = 'affiliatedCampaignCount';

    constructor( protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected route: ActivatedRoute,
                 protected router: Router,
                 protected creativeService: CreativeService,
                 protected localStorageService: LocalStorageService,
                 protected viewportScroller: ViewportScroller,
                 protected store: Store<AppState>
    ) {
        super( campaignService, siteService, route, router, creativeService, localStorageService, viewportScroller, store );
    }

    ngOnDestroy() {
        this.subscriptions.forEach( subscription => subscription.unsubscribe() );
    }

    loadCampaigns(isLoadingMore?: boolean) {
        this.hasMultipleCampaignGroup = false;
        this.selectedTabName = campaignTabName.affiliated;
        this.campaignTabDescription = campaignTabDescription.affiliated;
        this.store.dispatch( loadListAffiliatedCampaigns( new CampaignListPayload( this.conditions, isLoadingMore) ) );
    }

    ngDoCheck() {
        this.doSwitchTutorial();
    }

    isForTutorial( groupName: string, first: boolean ): boolean {
        return !groupName && first;
    }
}
