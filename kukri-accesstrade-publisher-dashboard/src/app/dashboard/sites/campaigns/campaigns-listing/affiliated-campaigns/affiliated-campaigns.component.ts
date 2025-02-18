import { AfterViewChecked, Component, DoCheck, OnDestroy } from '@angular/core';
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
    campaignDetailsPath,
    PublisherAccountService
} from '../../../../../shared';
import { BaseCampaignsListingComponent } from '../base-campaigns-listing.component';
import { Store } from "@ngrx/store";
import { loadListAffiliatedCampaigns } from 'src/app/store/actions/campaigns.actions';
import { AppState } from 'src/app/store/app.state';

@Component( {
    selector: 'app-affiliated-campaigns',
    templateUrl: './../campaigns-listing-tab.component.html',
    styleUrls: ['./../campaigns-listing.component.scss'],
} )
export class AffiliatedCampaignsComponent extends BaseCampaignsListingComponent implements DoCheck, OnDestroy, AfterViewChecked {

    campaignType = 'affiliatedCampaignCount';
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

    ngAfterViewChecked() {
        super.ngAfterViewChecked();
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
