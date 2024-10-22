import { Component, Input, OnInit } from '@angular/core';
import { Campaign } from '../../../../../shared';

@Component( {
    selector: 'app-similar-category-campaigns',
    templateUrl: './similar-category-campaigns.component.html',
    styleUrls: ['./similar-category-campaigns.component.scss']
} )
export class SimilarCategoryCampaignsComponent implements OnInit {

    @Input() similarCategory: string;
    @Input() similarCategoryCampaigns: Campaign[];
    @Input() similarCategoryValue: number;

    isLoading: boolean = false;

    isShowsimilarCategoryCampaigns: boolean;
    isShowSeeAll: boolean;
    noImagePath = 'assets/images/no-image.png';

    constructor() {
    }

    ngOnInit() {
        if ( this.similarCategory && this.similarCategoryCampaigns && this.similarCategoryCampaigns.length > 0 ) {
            this.isLoading = true;
            this.isShowsimilarCategoryCampaigns = true;
            if ( this.similarCategoryCampaigns.length >= 5 ) {
                this.isShowSeeAll = true;
            }
            this.isLoading = false;
        }
    }
}
