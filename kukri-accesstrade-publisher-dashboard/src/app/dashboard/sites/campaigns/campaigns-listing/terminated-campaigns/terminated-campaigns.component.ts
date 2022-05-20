import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs/observable/forkJoin';
import {
    CampaignService,
    SiteService,
    CreativeService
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
export class TerminatedCampaignsComponent extends BaseCampaignsListingComponent {

    constructor(
            protected campaignService: CampaignService,
            protected siteService: SiteService,
            protected route: ActivatedRoute,
            protected router: Router,
            protected creativeService : CreativeService) {
        super( campaignService, siteService, route, router, creativeService );
    }

    loadCampaigns() {
        this.isLoading = true;
        this.hasMultipleCampaignGroup = false;
        this.selectedTabName = campaignTabName.terminated;
        this.campaignTabDescription = campaignTabDescription.terminated;

        
        this.campaignService.listTerminatedCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries )
            .subscribe( campaigns => {
                this.campaigns = campaigns;

                this.isFailed = false;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            } );
    }

}
