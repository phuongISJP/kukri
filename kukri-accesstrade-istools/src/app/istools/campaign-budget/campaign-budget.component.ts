import { Component, OnInit } from '@angular/core';

@Component( {
    templateUrl: './campaign-budget.component.html',
} )
export class CampaignBudgetComponent implements OnInit {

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
