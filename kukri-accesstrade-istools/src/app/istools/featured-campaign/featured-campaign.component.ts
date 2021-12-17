import { Component, OnInit } from '@angular/core';

@Component( {
    templateUrl: './featured-campaign.component.html'
})
export class FeaturedCampaignComponent implements OnInit {

    private componentRef;

    constructor() {
    }

    ngOnInit() {
    }

    onActivate( componentRef ) {
        this.componentRef = componentRef;
    }
}
