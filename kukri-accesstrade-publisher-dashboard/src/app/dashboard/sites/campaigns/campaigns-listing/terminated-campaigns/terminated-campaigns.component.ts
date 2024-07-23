import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ViewportScroller } from "@angular/common";
import {
    CampaignService,
    CreativeService,
    LocalStorageService,
    SiteService
} from '../../../../../shared/services';
import { campaignTabDescription, campaignTabName, campaignDetailsPath } from '../../../../../shared/constants';
import { BaseCampaignsListingComponent } from "../base-campaigns-listing.component";

@Component( {
    selector: 'app-terminated-campaigns',
    templateUrl: './../campaigns-listing-tab.component.html',
    styleUrls: ['./../campaigns-listing.component.css']
} )
export class TerminatedCampaignsComponent extends BaseCampaignsListingComponent {

    campaignType: string = "terminatedCampaignCount";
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
        this.selectedTabName = campaignTabName.terminated;
        this.campaignTabDescription = campaignTabDescription.terminated;

        this.campaignService.listTerminatedCampaigns( this.siteId, this.keyword,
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
