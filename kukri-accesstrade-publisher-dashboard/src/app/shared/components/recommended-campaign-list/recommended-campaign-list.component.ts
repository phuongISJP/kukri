import { Component, Input, OnInit } from '@angular/core';
import { Campaign } from "../../models";

@Component( {
    selector: 'recommended-campaign-list',
    templateUrl: './recommended-campaign-list.component.html',
    styleUrls: ['./recommended-campaign-list.component.scss']
} )
export class RecommendedCampaignListComponent implements OnInit {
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
        console.log('this.campaigns', this.campaigns);
        if (this.campaigns && this.campaigns.length > 0) {
            if (this.campaigns.length > this.maxItems) {
                this.isShowSeeAll = true;
            }
        }
    }
}
