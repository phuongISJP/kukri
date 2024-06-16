import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Campaign } from '../../../../../shared';
import {
    mockTopCampaigns
} from "../../../../../shared/components/recommended-campaign-list/mockTopCampaigns";

@Component( {
    selector: 'app-similar-category-campaigns',
    templateUrl: './similar-category-campaigns.component.html',
    styleUrls: ['./similar-category-campaigns.component.scss']
} )
export class SimilarCategoryCampaignsComponent implements OnInit {

    @Input() similarCategory: string;
    @Input() similarCategoryCampaigns: Campaign[];
    @Input() similarCategoryValue: string;
    @Input() maxItems = 5;

    isShowsimilarCategoryCampaigns: boolean;
    isShowSeeAll: boolean;
    noImagePath = 'assets/images/no-image.png';
    currencyCode = '';

    ngOnInit() {
        if ( this.similarCategory && this.similarCategoryCampaigns && this.similarCategoryCampaigns.length > 0 ) {
            this.isShowsimilarCategoryCampaigns = true;
            if ( this.similarCategoryCampaigns.length > this.maxItems ) {
                this.isShowSeeAll = true;
            }
        }
    }
}
