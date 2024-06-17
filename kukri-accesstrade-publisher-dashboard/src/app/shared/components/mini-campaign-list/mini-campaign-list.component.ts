import { Component, Input, OnInit } from '@angular/core';
import { Campaign } from '../../models';

@Component( {
    selector: 'mini-campaign-list',
    templateUrl: './mini-campaign-list.component.html',
    styleUrls: ['./mini-campaign-list.component.scss']
} )
export class MiniCampaignListComponent implements OnInit {
    @Input() campaigns: Campaign[];
    @Input() categoryName = 'Featured Campaigns';
    @Input() maxItems = 3;
    @Input() showMedal = false;
    currencyCode: string;
    isShowSeeAll: any;
    similarCategoryValue: any;
    isLoading = false;
    noImagePath = 'assets/images/no-image.png';
    medalIcons = [
        'assets/images/icons/gold.svg',
        'assets/images/icons/silver.svg',
        'assets/images/icons/bronze.svg'
    ];

    constructor() {

    }

    ngOnInit() {
        if (this.campaigns && this.campaigns.length > 0) {
            if (this.campaigns.length > this.maxItems) {
                this.isShowSeeAll = true;
            }
        }
    }
}
