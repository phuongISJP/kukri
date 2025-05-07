import { Component, Input, OnInit } from '@angular/core';
import {
    Campaign,
    CampaignService,
    dateRangeLabels,
    FindCampaignDetailsRequest,
    longDateTimeFormat,
    MomentService,
    rewardType,
    SiteService,
    StringService,
    UpsizedReward
} from '../../../../../../../shared';
import {
    HourlyRewardItem,
    HourlyRewardResponse
} from "../../../../../../../shared/models/campaigns/hourly-reward.model";

@Component( {
    selector: 'app-upsized-reward',
    templateUrl: './upsized-reward.component.html',
    styleUrls: ['./upsized-reward.component.scss']
} )
export class UpsizedRewardComponent implements OnInit {
    @Input() campaign: Campaign;
    @Input() currencyCode: string;

    protected readonly longDateTimeFormat = longDateTimeFormat;
    maxRewardsToShow = 3;
    upsizedRewards: UpsizedReward[] = [];
    hourlyRewards: HourlyRewardItem[] = [];
    conditions: FindCampaignDetailsRequest;
    isLoading = false;

    constructor(
        private campaignService: CampaignService,
        private stringService: StringService,
        private momentService: MomentService,
        private siteService: SiteService
    ) {
    }

    ngOnInit() {
        this.initConditions();
        this.loadHourlyRewards();
    }

    initConditions() {
        const siteId = this.siteService.getCurrentSiteId();
        const campaignId = this.campaign.id;

        this.conditions = new FindCampaignDetailsRequest(campaignId, siteId);
    }

    loadHourlyRewards() {
        this.isLoading = true;
        this.campaignService.getHourlyReward(this.conditions).subscribe({
            next: (hourlyRewardResponse) => {
                const allHourlyRewards = hourlyRewardResponse.hourlyRewards;
                this.hourlyRewards = this.campaignService.detectHourlyRewards(allHourlyRewards);
                this.isLoading = false;
            },
            error: () => {
                this.isLoading = false;
                this.upsizedRewards = this.campaignService.detectUpsizedRewards(this.campaign);
            }
        });
    }

    getUnit( type: string ) {
        return type === rewardType.cpaSales ? '%' : ` ${this.currencyCode}`;
    }

    generateUpsizedRewardsPath( campaignId: number ) {
        const thisMonthParam = this.stringService.trimAndLower( dateRangeLabels.THIS_MONTH );
        const lastSixMonthsParam = this.stringService.trimAndLower( dateRangeLabels.LAST_6_MONTHS );
        if ( !this.upsizedRewards.length ) {
            return `/#${this.campaignService.buildCampaignUpsizedRewardsPath( campaignId, lastSixMonthsParam )}`;
        }

        return `/#${this.campaignService.buildCampaignUpsizedRewardsPath( campaignId, thisMonthParam )}`;
    }
}
