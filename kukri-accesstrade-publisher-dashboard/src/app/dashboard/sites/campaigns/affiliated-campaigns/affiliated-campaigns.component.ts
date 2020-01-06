import { Component } from '@angular/core';
import { Campaign } from '../../../../shared/models';
import {
    CampaignService,
    CampaignTabService,
    CountryService,
    SiteService,
    LocalStorageService
} from '../../../../shared/services';
import { campaignTab } from '../../../../shared/constants';
import { CampaignSearchBaseComponent } from "../campaign-base";

@Component( {
    templateUrl: 'affiliated-campaigns.component.html'
})

export class AffiliatedCampaignsComponent extends CampaignSearchBaseComponent {
    campaignTab: any = campaignTab;
    campaigns: Campaign[];
    keyword: string;
    isLoading: boolean;
    isFailed: boolean;
    readonly isAffiliated: boolean = true;

    constructor( private campaignService: CampaignService, private siteService: SiteService,
            protected campaignTabService: CampaignTabService, 
            protected countryService: CountryService, 
            protected localStorageService: LocalStorageService) {
        super( campaignTabService, countryService , localStorageService);
    }

    ngOnInit() {
        this.isLoading = true;

        this.campaignService.listAffiliatedCampaigns( this.siteService.getCurrentSiteId() ).subscribe(
            ( campaigns: Campaign[] ) => {
                this.campaigns = campaigns;
                this.setCurrency();
                this.isLoading = false;
                if (this.campaigns.length == 0) {
                    this.endApplyCampaignTutorial();
                }
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}
