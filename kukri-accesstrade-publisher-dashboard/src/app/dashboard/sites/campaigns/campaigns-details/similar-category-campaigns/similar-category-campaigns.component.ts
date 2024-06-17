import { Component, Input, OnChanges, OnInit, SimpleChange } from '@angular/core';
import { Campaign } from '../../../../../shared';

@Component( {
    selector: 'app-similar-category-campaigns',
    templateUrl: './similar-category-campaigns.component.html',
    styleUrls: ['./similar-category-campaigns.component.scss']
} )
export class SimilarCategoryCampaignsComponent implements OnInit, OnChanges {

    @Input() similarCategory: string;
    @Input() similarCategoryCampaigns: Campaign[];
    @Input() similarCategoryValue: string;
    @Input() maxItems = 5;

    isShowsimilarCategoryCampaigns: boolean;
    isShowSeeAll: boolean;
    noImagePath = 'assets/images/no-image.png';
    currencyCode = '';

    ngOnInit() {

    }

    ngOnChanges( changes: { [propKey: string]: SimpleChange } ) {
        console.log( changes)
        if ( changes.similarCategoryCampaigns && changes.similarCategoryCampaigns.currentValue ) {
            this.similarCategoryCampaigns = changes.similarCategoryCampaigns.currentValue;
            if ( this.similarCategoryCampaigns.length > this.maxItems ) {
                this.isShowSeeAll = true;
            }
        }
    }
}
