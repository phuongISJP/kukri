import { Component, Input, OnInit } from '@angular/core';
import {
    Campaign,
    longDateTimeFormat,
    rewardType,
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

    showFullUpsizedRewards = false;
    protected readonly longDateTimeFormat = longDateTimeFormat;
    maxRewardsToShow = 3;
    upsizedRewards: UpsizedReward[] = [];

    constructor() {
    }

    ngOnInit() {
        this.detectUpsizedRewards( this.campaign );
    }

    detectUpsizedRewards( value: Campaign ) {
        if ( value.defaultRewards.length > 0 || value.categoryRewards.length > 0 ) {
            this.upsizedRewards = value.defaultRewards.slice();

            if ( value.categoryRewards.length > 0 ) {
                const rewards = value.categoryRewards.reduce( ( acc, categoryReward ) => {
                    return acc.concat( categoryReward.allCategoryRewards );
                }, [] );
                this.upsizedRewards = this.upsizedRewards.concat( rewards );
            }
        } else {
            this.upsizedRewards = [];
        }
    }


    getUnit( type: string ) {
        return type === rewardType.cpaSales ? '%' : ` ${this.currencyCode}`;
    }
}
