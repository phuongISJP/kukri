import { Component } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { FeaturedCampaign } from '../../../../shared/models/';

@Component( {
    templateUrl: './details-tab.component.html',
    styleUrls: [ '../../base-component/base-style.css' ]
} )
export class DetailsTabComponent {

    private maxFeaturedCampaignSize: number = 6;

    featuredCampaigns: FeaturedCampaign[] = [];
    selectedCountryCode: string = "";
    showEditButton = false;

    constructor( protected router: Router ) {
    }

    ngOnInit() {
        this.initFeaturedCampaigns();
    }

    initFeaturedCampaigns() {
        if ( this.featuredCampaigns.length < this.maxFeaturedCampaignSize ) {
            let emptyIndex = this.featuredCampaigns.length;
            const maxIndex = this.maxFeaturedCampaignSize - this.featuredCampaigns.length;
            for (var i = 0; i < maxIndex; i++ ) {
                emptyIndex++;
                this.featuredCampaigns.push( new FeaturedCampaign( emptyIndex, 0, '' ) );
            }
        }
    }

    moveEditPage() {
        this.router.navigate( ['istools/featured-campaign/edit'], { queryParams: { countryCode: this.selectedCountryCode } } );
    }
}
