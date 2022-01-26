import { Component } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { FeaturedCampaign } from '../../../../shared/models/';

@Component( {
    templateUrl: './details-tab.component.html',
    styleUrls: [ '../../base-component/base-style.css' ]
} )
export class DetailsTabComponent {

    featuredCampaigns: FeaturedCampaign[] = [];
    selectedCountryCode: string = "";
    isEdit = false;

    constructor( protected router: Router ) {
    }

    ngOnInit() {
    }

    moveEditPage() {
        this.router.navigate( ['istools/featured-campaign/edit'], { queryParams: { countryCode: this.selectedCountryCode } } );
    }
}
