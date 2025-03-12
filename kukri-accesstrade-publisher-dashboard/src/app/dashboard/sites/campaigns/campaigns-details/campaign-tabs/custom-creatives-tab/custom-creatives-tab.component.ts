import { Component, Input, OnInit } from '@angular/core';
import { Campaign, CustomCreative, ItemGroup } from '../../../../../../shared';

@Component( {
    selector: 'app-custom-creatives-tab',
    templateUrl: './custom-creatives-tab.component.html'
} )
export class CustomCreativesTabComponent implements OnInit {

    @Input() campaign: Campaign;
    @Input() campaignTabAvailable: boolean;
    @Input() isQuickLink: boolean = false;
    newCustomCreative: CustomCreative = new CustomCreative();

    campaignId: number;
    isCustomCreativeAvailable: boolean;
    isLoading: false

    constructor() {}

    ngOnInit() {
        this.campaignId = this.campaign.id;
        this.isCustomCreativeAvailable = this.campaignTabAvailable;
        this.newCustomCreative.selectedOriginalCreative =  new ItemGroup( '', undefined );
    }
}
