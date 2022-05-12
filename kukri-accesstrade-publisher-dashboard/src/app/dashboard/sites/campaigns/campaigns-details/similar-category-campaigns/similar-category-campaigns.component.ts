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

    @Input() categories: ItemGroup[];
    @Input() campaignId: number;

    keyword: string = '';
    selectedCampaignCategories: string = '';
    selectedCampaignTypes: string = '';
    selectedCountries: string = '';
    isLoading: boolean = false;
    isFailed: boolean = false;

    isShowsimilarCategoryCampaigns: boolean;
    isShowSeeAll : boolean;
    similarCategory : string;
    similarCategoryValue;
    similarCategoryCampaigns: Campaign[] = [];
    campaigns: Campaign[] = [];
    noImagePath = 'assets/images/no-image.png';
    indexes: number[] = [];
    constructor( private router: Router, private campaignService: CampaignService, private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;
        console.log(this.categories);
        if(this.categories && this.categories.length > 0){
            this.similarCategory = this.categories[0].name;
            this.similarCategoryValue = this.categories[0].value;
            this.campaignService.listUnaffiliatedCampaigns( this.siteService.getCurrentSiteId(), this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries )
                .subscribe( campaigns => {
                    this.campaigns = campaigns.content;
                    if ( this.campaigns.length > 0 ) {
                        this.isShowsimilarCategoryCampaigns = true;
                    }
                   /* if ( this.campaigns.length > 5 ) {
                        this.isShowSeeAll = true;
                    }*/
                    this.isShowSeeAll = true;
                    console.log(  this.campaigns );
                    this.createSimilarCategoryCampaignsBy( this.campaigns.filter( campiagn => campiagn.id != this.campaignId ) );
                    this.isFailed = false;
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                });
        }
    }

    createSimilarCategoryCampaignsBy( campaigns: Campaign[] ) {
        console.log(  campaigns );
        let similarCategoryCampaignsCount = campaigns.length > 5 ? 5 : campaigns.length;
        while ( this.similarCategoryCampaigns.length < similarCategoryCampaignsCount ) {
            let index = this.getRandomIndex( campaigns.length - 1 )
            if ( this.indexes.indexOf( index ) === -1 ) {
                this.similarCategoryCampaigns.push( campaigns[index] );
            }
         }
    }

    getRandomIndex( maximumNumber ) {
        return Math.floor( Math.random() * maximumNumber );
    }
}
