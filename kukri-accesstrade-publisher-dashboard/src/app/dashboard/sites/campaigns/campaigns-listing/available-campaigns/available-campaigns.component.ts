import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
    CampaignService,
    CreativeService,
    LocalStorageService,
    SiteService
} from '../../../../../shared/services';
import { campaignTabDescription, campaignTabName } from '../../../../../shared/constants';
import { BaseCampaignsListingComponent } from "../base-campaigns-listing.component";

@Component( {
    selector: 'app-recommended-campaigns',
    templateUrl: './../campaigns-listing-tab.component.html',
    styleUrls: ['./../campaigns-listing.component.css']
} )
export class AvailableCampaignsComponent extends BaseCampaignsListingComponent {

    constructor( protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected route: ActivatedRoute,
                 protected router: Router,
                 protected creativeService : CreativeService,
                 protected localStorageService: LocalStorageService ) {
        super( campaignService, siteService, route, router,creativeService,localStorageService );
    }

    loadCampaigns() {
        this.isLoading = true;
        this.hasMultipleCampaignGroup = false;
        this.selectedTabName = campaignTabName.available;
        this.campaignTabDescription = campaignTabDescription.available;

        
        this.campaignService.listUnaffiliatedCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries )
            .subscribe( campaigns => {
                this.campaigns = campaigns.content;

                this.isFailed = false;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            } );
    }
}
