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
export class AffiliatedCampaignsComponent extends BaseCampaignsListingComponent {

    constructor(
            protected campaignService: CampaignService,
            protected siteService: SiteService,
            protected route: ActivatedRoute,
            protected router: Router ) {
        super( campaignService, siteService, route, router );
    }

    loadCampaigns() {
        this.isLoading = true;
        this.campaignService.listAffiliatedCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries )
            .subscribe( campaigns => {
                this.campaigns = campaigns;
                console.log(this.campaigns)

                this.hasMultipleCampaignGroup = false;
                this.selectedTabName = campaignTabName.affiliated;
                this.campaignTabDescription = campaignTabDescription.affiliated;

                this.isFailed = false;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            } );
    }

}
