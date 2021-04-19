import { Component, OnInit } from '@angular/core';

@Component( {
    selector: 'app-brand-bidding',
    templateUrl: './bidding-detection.component.html',
    styleUrls: ['./base-component/base-style.css']
} )
export class BiddingDetectionComponent implements OnInit {

    constructor() {
    }

    ngOnInit() {
    }

    private componentRef;

    private get campaignId() {
        return this.componentRef && this.componentRef.campaignId;
    }

    private get campaignName() {
        return this.componentRef && this.componentRef.campaignName;
    }

    onActivate( componentRef ) {
        this.componentRef = componentRef;
    }
}
