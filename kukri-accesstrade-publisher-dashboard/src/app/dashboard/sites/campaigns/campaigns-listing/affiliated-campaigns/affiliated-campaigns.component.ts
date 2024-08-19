import { Component, DoCheck } from '@angular/core';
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
    selector: 'app-affiliated-campaigns',
    templateUrl: './../campaigns-listing-tab.component.html',
    styleUrls: ['./../campaigns-listing.component.css']
} )
export class AffiliatedCampaignsComponent extends BaseCampaignsListingComponent implements DoCheck {

    campaignType: string = "affiliatedCampaignCount";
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
        this.selectedTabName = campaignTabName.affiliated;
        this.campaignTabDescription = campaignTabDescription.affiliated;
        this.campaignService.listAffiliatedCampaigns( this.siteId, this.keyword,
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

    ngDoCheck() {
        this.doSwitchTutorial();
    }

    isForTutorial( groupName: string, first: boolean ): boolean {
        return !groupName && first;
    }
}
