import { Component, Input, OnInit } from '@angular/core';
import {
    Campaign,
    CampaignService,
    dateRangeLabels,
    longDateTimeFormat,
    rewardType,
    StringService,
    UpsizedReward
} from '../../../../../../../shared';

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

    constructor(
        private campaignService: CampaignService,
        private stringService: StringService,
    ) {
    }

    ngOnInit() {
        this.upsizedRewards = this.campaignService.detectUpsizedRewards( this.campaign );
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
