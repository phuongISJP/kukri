import { Component } from '@angular/core';
import { Campaign } from '../../../../shared/models';
import {
    CampaignService,
    CampaignTabService,
    CountryService,
    SiteService
} from '../../../../shared/services';
import { selfConversionRestriction, campaignTab } from '../../../../shared/constants';
import { TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'applied-campaigns.component.html'
})

export class AppliedCampaignsComponent {
    selfConversionRestriction: any = selfConversionRestriction;
    campaignTab: any = campaignTab;
    campaigns: Campaign[];
    keyword: string;
    isLoading: boolean;
    isFailed: boolean;
    currencyCode: string;

    constructor( private campaignTabService: CampaignTabService, private campaignService: CampaignService, private siteService: SiteService, private translate: TranslateService, private countryService: CountryService ) { }

    ngOnInit() {
        this.isLoading = true;
    
        this.campaignService.listAppliedCampaigns( this.siteService.getCurrentSiteId() ).subscribe(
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
    
    showCampaign(id: number, name: string, tab: string) {
        this.campaignTabService.selectCampaign(id, name, tab);
    }

    setCurrency() {
        this.countryService.getCurrency().subscribe(
            ( currency: string ) => {
                this.currencyCode = currency;
            }
        );
    }

}