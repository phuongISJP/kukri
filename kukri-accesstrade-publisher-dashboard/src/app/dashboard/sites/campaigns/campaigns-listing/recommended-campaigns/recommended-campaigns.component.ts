import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs/observable/forkJoin';
import {
    CampaignService,
    SiteService
} from '../../../../../shared/services';
import {
    campaignGroupName,
    campaignTabDescription,
    campaignTabName
} from '../../../../../shared/constants';
import {
    CampaignGroup
} from '../../../../../shared/models';
import { BaseCampaignsListingComponent } from "../base-campaigns-listing.component";

@Component( {
    selector: 'app-recommended-campaigns',
    templateUrl: './../campaigns-listing-tab.component.html',
    styleUrls: ['./../campaigns-listing.component.css']
} )
export class RecommendedCampaignsComponent extends BaseCampaignsListingComponent {

    constructor(
            protected campaignService: CampaignService,
            protected siteService: SiteService,
            protected route: ActivatedRoute,
            protected router: Router ) {
        super( campaignService, siteService, route, router );
    }

    loadCampaigns() {
        this.isLoading = true;
        forkJoin( [
            this.campaignService.listFeaturedCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries ),
            this.campaignService.listFastestGrowingCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries ),
            this.campaignService.listTopCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries ) ]
        ).subscribe(
            data => {
                this.recommendedCampaigns = [
                    new CampaignGroup( campaignGroupName.featureCampaign, data[0] ),
                    new CampaignGroup( campaignGroupName.fastestCampaign, data[1] ),
                    new CampaignGroup( campaignGroupName.TopCampaign, data[2] )
                ];

                this.hasMultipleCampaignGroup = true;
                this.selectedTabName = campaignTabName.recommended;
                this.campaignTabDescription = campaignTabDescription.available;

                this.isFailed = false;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
       );
    }
}
