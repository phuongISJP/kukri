import { Component, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ViewportScroller } from "@angular/common";
import { forkJoin } from 'rxjs/observable/forkJoin';
import {
    CampaignService,
    CreativeService,
    LocalStorageService,
    SiteService
} from '../../../../../shared/services';
import {
    campaignGroupName,
    campaignTabDescription,
    campaignTabName
} from '../../../../../shared/constants';
import { CampaignGroup } from '../../../../../shared/models';
import { BaseCampaignsListingComponent } from "../base-campaigns-listing.component";
import { CampaignsListingComponent } from '../campaigns-listing.component';

@Component( {
    selector: 'app-recommended-campaigns',
    templateUrl: './../campaigns-listing-tab.component.html',
    styleUrls: ['./../campaigns-listing.component.css']
} )
export class RecommendedCampaignsComponent extends BaseCampaignsListingComponent {

    campaignType: string = "unaffiliatedCampaignCount";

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
        this.hasMultipleCampaignGroup = true;
        this.selectedTabName = campaignTabName.recommended;
        this.campaignTabDescription = campaignTabDescription.available;

        forkJoin( [
            this.campaignService.listFeaturedCampaigns(this.siteId, this.keyword,
                    this.selectedCampaignCategories, this.selectedCampaignTypes,
                    this.selectedCampaignApplications, this.selectedCountries),
            this.campaignService.listFastestGrowingCampaigns(this.siteId, this.keyword,
                    this.selectedCampaignCategories, this.selectedCampaignTypes,
                    this.selectedCampaignApplications, this.selectedCountries),
            this.campaignService.listTopCampaigns(this.siteId, this.keyword,
                    this.selectedCampaignCategories, this.selectedCampaignTypes,
                    this.selectedCampaignApplications, this.selectedCountries ) ]
        ).subscribe(
            data => {
                const featuredCampaigns = data[0];
                const fastestCampaigns = data[1];
                const topCampaigns = data[2];
                this.setLatestCampaigns( featuredCampaigns);
                this.setLatestCampaigns( fastestCampaigns);
                this.setLatestCampaigns( topCampaigns);
                this.recommendedCampaigns = [
                    new CampaignGroup( campaignGroupName.featureCampaign, featuredCampaigns ),
                    new CampaignGroup( campaignGroupName.fastestCampaign, fastestCampaigns ),
                    new CampaignGroup( campaignGroupName.TopCampaign, topCampaigns )
                ];
                this.recommendedCampaignsCount = data[0].length + data[1].length + data[2].length;
                this.isCampaignNotExist = this.recommendedCampaignsCount == 0;
                this.isFailed = false;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
       );
    }

    ngDoCheck() {
        this.doSwitchTutorial()
    }

    isForTutorial( groupName: string, first: boolean ) {
        return groupName == campaignGroupName.featureCampaign && first;
    }

    isCampaignStillAvailable() {
        return false;
    }
}
