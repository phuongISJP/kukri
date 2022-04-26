import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { Campaign } from '../../../../../../shared/models';

@Component( {
    selector: 'app-custom-creatives-tab',
    templateUrl: './custom-creatives-tab.component.html',
    encapsulation: ViewEncapsulation.None
} )
export class CustomCreativesTabComponent implements OnInit {

    @Input() campaign: Campaign;
    @Input() campaignStatus: String;
    @Input() campaignTabAvailable: boolean;

    campaignId: number;
    isCustomCreativeAvailable: boolean;

    constructor() {}

    ngOnInit() {
        this.campaignId = this.campaign.id;
        this.isCustomCreativeAvailable = this.campaignTabAvailable;
    }
}
