import { Component, Input, OnInit } from '@angular/core';
import { longDateTimeFormat, UpsizedReward } from '../../../../../../../shared';

@Component( {
    selector: 'app-upsized-reward',
    templateUrl: './upsized-reward.component.html',
    styleUrls: ['./upsized-reward.component.scss']
} )

export class UpsizedRewardComponent implements OnInit {
    @Input() upsizedRewards: UpsizedReward[] = [];
    showFullUpsizedRewards = false;
    protected readonly longDateTimeFormat = longDateTimeFormat;
    maxRewardsToShow = 3;
    currentDateTime = new Date();
    endOfCurrentMonth = new Date( this.currentDateTime.getFullYear(), this.currentDateTime.getMonth() + 1, 0 );
    startOfCurrentMonth = new Date( this.currentDateTime.getFullYear(), this.currentDateTime.getMonth(), 1 );

    constructor() {
    }

    ngOnInit() {
    }
}
