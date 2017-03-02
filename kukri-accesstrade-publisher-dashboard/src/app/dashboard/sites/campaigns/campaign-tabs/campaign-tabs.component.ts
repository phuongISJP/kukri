import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { campaignTab, campaignTabs } from "../../../../shared/constants";
import { StringService } from "../../../../shared/services";

@Component( {
    templateUrl: 'campaign-tabs.component.html'
})

export class CampaignTabsComponent {
    campaignTab: any = campaignTab;
    selectedCampaignTab: string;
    campaignId: number;

    constructor( private router: Router, private route: ActivatedRoute, private stringService: StringService ) {
        this.route.params.subscribe( params => {
            this.campaignId = parseInt( params['campaignId'] );
            
            for( let i = 0; i < campaignTabs.length; i++ ) {
                if (this.stringService.endsWith(this.router.url, campaignTabs[i])) {
                    this.selectedCampaignTab = campaignTabs[i];
                    break;
                }
            }
        });
    }

    ngAfterViewInit () {
        this.route.params.subscribe( params => {
            this.campaignId = parseInt( params['campaignId'] );
            
            for( let i = 0; i < campaignTabs.length; i++ ) {
                if (this.stringService.endsWith(this.router.url, campaignTabs[i])) {
                    this.selectedCampaignTab = campaignTabs[i];
                    break;
                }
            }
        });
    }
}