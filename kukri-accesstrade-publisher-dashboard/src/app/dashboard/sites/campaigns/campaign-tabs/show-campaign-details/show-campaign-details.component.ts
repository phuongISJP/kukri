import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Campaign } from '../../../../../shared/models';
import { CampaignService, SiteService } from '../../../../../shared/services';
import { affiliationStatus, selfConversionRestriction, budgetType } from '../../../../../shared/constants';

@Component( {
    templateUrl: 'show-campaign-details.component.html'
})

export class ShowCampaignDetailsComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isApplied: boolean;
    campaignId: number;
    campaign: Campaign;
    affiliationStatus: any = affiliationStatus;
    selfConversionRestriction: any = selfConversionRestriction;
    budgetType: any = budgetType;

    constructor( private campaignService: CampaignService, private siteService: SiteService, private router: Router, private route: ActivatedRoute ) { }

    ngOnInit() {
        this.isLoading = true;
        this.campaignService.getCampaignDetails( this.siteService.getCurrentSiteId(), this.campaignId )
            .subscribe(( campaign: Campaign ) => {
                this.cleanCategoryReward(campaign);
                this.campaign = campaign;
                this.isLoading = false;
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    cleanCategoryReward(campaign: Campaign){
        if(campaign.categoryRewards){
            for (let index = 0; index < campaign.categoryRewards.length; index ++){
                if(!campaign.categoryRewards[index].name){
                    campaign.categoryRewards.splice(index);
                }
            }
        }
    }
    apply() {
        this.isLoading = true;
        this.isApplied = false;
        this.isFailed = false;

        let siteId = this.siteService.getCurrentSiteId();
        let selectedCampaignIds: number[] = [this.campaignId];

        this.campaignService.applyCampaigns( siteId, selectedCampaignIds ).subscribe(
            ( isApplied: boolean ) => {
                if ( isApplied ) {
                    this.isApplied = isApplied;
                    this.ngOnInit();
                } else {
                    this.isFailed = true;
                    this.isLoading = false;
                }


            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}