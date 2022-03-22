import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs/observable/forkJoin';
import {
    CampaignService,
    SiteService
} from '../../../../../shared/services';
import {
    campaignTabDescription,
    campaignTabName
} from '../../../../../shared/constants';
import { BaseCampaignsListingComponent } from "../base-campaigns-listing.component";

@Component( {
    selector: 'app-recommended-campaigns',
    templateUrl: './../campaigns-listing-tab.component.html',
    styleUrls: ['./../campaigns-listing.component.css']
} )
export class AvailableCampaignsComponent extends BaseCampaignsListingComponent {

    constructor(
            protected campaignService: CampaignService,
            protected siteService: SiteService,
            protected route: ActivatedRoute,
            protected router: Router ) {
        super( campaignService, siteService, route, router );
    }

    loadCampaigns() {
        this.isLoading = true;
        this.campaignService.listUnaffiliatedCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries )
            .subscribe( campaigns => {
                this.campaigns = campaigns.content;

                this.hasMultipleCampaignGroup = false;
                this.selectedTabName = campaignTabName.available;
                this.campaignTabDescription = campaignTabDescription.available;

                this.isFailed = false;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            } );
    }
}
