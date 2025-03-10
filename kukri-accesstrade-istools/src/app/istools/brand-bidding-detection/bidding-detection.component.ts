import { Component, OnInit } from '@angular/core';

@Component( {
    selector: 'app-brand-bidding',
    templateUrl: './bidding-detection.component.html',
    styleUrls: ['./base-component/base-style.css']
} )
export class BiddingDetectionComponent implements OnInit {

    constructor() {
    }

    protected get campaignId() {
        return this.componentRef && this.componentRef.campaignId;
    }

    protected get campaignName() {
        return this.componentRef && this.componentRef.campaignName;
    }

    private componentRef: { campaignId: any; campaignName: any; };

    ngOnInit() {
    }

    onActivate( componentRef: { campaignId: any; campaignName: any; } ) {
        this.componentRef = componentRef;
    }
}
