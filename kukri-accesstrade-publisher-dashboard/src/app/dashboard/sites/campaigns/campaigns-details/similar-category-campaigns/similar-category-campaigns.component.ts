import { Component, OnInit, Input } from '@angular/core';
import { Campaign } from '../../../../../shared/models';
import { Item, ItemGroup } from 'src/app';
import { Router } from '@angular/router'
import {
    CampaignService,
    SiteService
} from '../../../../../shared/services';

@Component( {
    selector: 'app-similar-category-campaigns',
    templateUrl: './similar-category-campaigns.component.html',
    styleUrls: ['./similar-category-campaigns.component.css']
})
export class SimilarCategoryCampaignsComponent implements OnInit {

    @Input() similarCategory : string;
    @Input() similarCategoryCampaigns: Campaign[];

    isLoading: boolean = false;

    isShowsimilarCategoryCampaigns: boolean;
    isShowSeeAll : boolean;
    noImagePath = 'assets/images/no-image.png';
    constructor( private router: Router, private campaignService: CampaignService, private siteService: SiteService ) { }

    ngOnInit() {
        console.log(this.similarCategory);
        console.log(this.similarCategoryCampaigns);
        if(this.similarCategory && this.similarCategoryCampaigns && this.similarCategoryCampaigns.length > 0){
            this.isLoading = true;
            this.isShowsimilarCategoryCampaigns = true;
           /* if ( this.similarCategoryCampaigns.length > 5 ) {
                this.isShowSeeAll = true;
            }*/
            this.isShowSeeAll = true;
            console.log(  this.similarCategoryCampaigns );
            this.isLoading = false;
        }
    }
}
