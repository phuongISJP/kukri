import { Component } from '@angular/core';
import { Campaign } from '../../../../shared/models';
import {
    CampaignService,
    CampaignTabService,
    SiteService,
    LocalStorageService,
    PublisherAccountService
} from '../../../../shared/services';
import { selfConversionRestriction, campaignTab } from '../../../../shared/constants';
import { TranslateService } from '@ngx-translate/core';
import { CampaignSearchBaseComponent } from "../campaign-base";

@Component( {
    templateUrl: 'applied-campaigns.component.html'
})

export class AppliedCampaignsComponent extends CampaignSearchBaseComponent {
    selfConversionRestriction: any = selfConversionRestriction;
    campaignTab: any = campaignTab;
    campaigns: Campaign[];
    keyword: string;
    isLoading: boolean;
    isFailed: boolean;

    constructor( protected campaignTabService: CampaignTabService, 
        private campaignService: CampaignService, private siteService: SiteService,
        private translate: TranslateService,
        protected localStorageService: LocalStorageService,
        protected publisherAccountService: PublisherAccountService) {
        super( campaignTabService, localStorageService, publisherAccountService );
    }

    ngOnInit() {
        this.isLoading = true;
    
        this.campaignService.listAppliedCampaigns( this.siteService.getCurrentSiteId(), '', null, null, null ).subscribe(
            ( campaigns: Campaign[] ) => {
                this.campaigns = campaigns;
                this.setCurrency();
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}