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
    currencyCode: string;
    isShowSeeAll: any;
    similarCategoryValue: any;
    isLoading = false;
    noImagePath = 'assets/images/no-image.png';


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
