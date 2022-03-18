import { Component, OnInit } from '@angular/core';
import { CampaignsListingComponent } from "../campaigns-listing.component";
import {
    CampaignService,
    SiteService,
    CampaignTabService,
    LocalStorageService,
    PublisherAccountService,
    GoogleChartsService,
    CategoryService
} from '../../../../../shared/services';
import { forkJoin } from 'rxjs/observable/forkJoin';
import {
    campaignGroupName,
    campaignTabDescription,
    campaignTabName
} from '../../../../../shared/constants';
import {
    CampaignGroup
} from '../../../../../shared/models';
import { Router } from '@angular/router';

@Component( {
    selector: 'app-recommended-campaigns',
    templateUrl: './../campaigns-listing.component.html',
    styleUrls: ['./../campaigns-listing.component.css']
} )
export class RecommendedCampaignsComponent extends CampaignsListingComponent {

    constructor(
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected googleChartsService: GoogleChartsService,
        protected campaignTabService: CampaignTabService,
        protected localStorageService: LocalStorageService,
        protected publisherAccountService: PublisherAccountService,
        protected categoryService: CategoryService,
        protected router: Router ) {
        super( campaignService, siteService, googleChartsService, campaignTabService, localStorageService, publisherAccountService, categoryService, router );
    }

    ngOnInit() {
        this.initialize();
        forkJoin( [
            this.campaignService.countCampaignSummaries( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries ),
            this.campaignService.listFeaturedCampaigns( this.siteId ),
            this.campaignService.listFastestGrowingCampaigns( this.siteId ),
            this.campaignService.listTopCampaigns( this.siteId ) ]
        ).subscribe(
            data => {
                this.campaignCount = data[0];

                this.createCampaignTabItems();
                this.selectedTabName = campaignTabName.recommended;

                this.hasMultipleCampaignGroup = true;
                this.campaignTabDescription = campaignTabDescription.available;
                this.recommendedCampaigns = [
                    new CampaignGroup( campaignGroupName.featureCampaign, data[1] ),
                    new CampaignGroup( campaignGroupName.fastestCampaign, data[2] ),
                    new CampaignGroup( campaignGroupName.TopCampaign, data[3] )
                ];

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
