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
    campaignTabDescription,
    campaignTabName
} from '../../../../../shared/constants';
import {
    Campaign
} from '../../../../../shared/models';
import { Router } from '@angular/router';

@Component( {
    selector: 'app-recommended-campaigns',
    templateUrl: './../campaigns-listing.component.html',
    styleUrls: ['./../campaigns-listing.component.css']
} )
export class AffiliatedCampaignsComponent extends CampaignsListingComponent {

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
            this.campaignService.listAffiliatedCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries ) ]
        ).subscribe(
            data => {
                this.campaignCount = data[0];

                this.createCampaignTabItems();
                this.selectedTabName = campaignTabName.affiliated;

                this.hasMultipleCampaignGroup = false;
                this.campaigns = data[1];
                this.campaignTabDescription = campaignTabDescription.affiliated;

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
