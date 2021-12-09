import { Component } from '@angular/core';
import { FeaturedCampaign } from '../../../../shared/models/';

@Component( {
    templateUrl: './details-tab.component.html',
    styleUrls: [ './details-tab-style.css' ]
} )
export class DetailsTabComponent {

    featuredCampaigns: FeaturedCampaign[] = [];
    selectedCountryCode: string = "";

    constructor(){
    }

    ngOnInit() {
    }
}
