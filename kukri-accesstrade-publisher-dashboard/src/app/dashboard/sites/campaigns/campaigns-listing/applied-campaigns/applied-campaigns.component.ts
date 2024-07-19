import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import {
    CampaignService,
    campaignTabDescription,
    campaignTabName,
    CreativeService,
    LocalStorageService,
    SiteService,
    campaignDetailsPath,
} from '../../../../../shared';
import { BaseCampaignsListingComponent } from '../base-campaigns-listing.component';

@Component( {
    selector: 'app-applied-campaigns',
    templateUrl: './../campaigns-listing-tab.component.html',
    styleUrls: ['./../campaigns-listing.component.css']
} )
export class AppliedCampaignsComponent extends BaseCampaignsListingComponent {

    campaignType: string = "appliedCampaignCount";
    readonly campaignDetailsPath: string = campaignDetailsPath;

    constructor( protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected route: ActivatedRoute,
                 protected router: Router,
                 protected creativeService : CreativeService,
                 protected localStorageService: LocalStorageService,
                 protected viewportScroller: ViewportScroller ) {
        super( campaignService, siteService, route, router, creativeService, localStorageService, viewportScroller );
    }

    loadCampaigns() {
        this.isLoading = true;
        this.hasMultipleCampaignGroup = false;
        this.selectedTabName = campaignTabName.applied;
        this.campaignTabDescription = campaignTabDescription.applied;

        this.campaignService.listAppliedCampaigns( this.siteId, this.keyword,
                this.selectedCampaignCategories, this.selectedCampaignTypes,
                this.selectedCampaignApplications, this.selectedCountries,
                this.startIndex, this.loadMoreCampaignCount )
            .subscribe( campaigns => {
                this.campaigns = this.campaigns.concat( campaigns );
                this.campaigns = this.removeDuplicateData(this.campaigns);
                this.isFailed = false;
                this.isLoading = false;
                this.isFetchingMoreCampaigns = false;
                this.startIndex += campaigns.length;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
                this.isFetchingMoreCampaigns = false;
            } );
    }
}
