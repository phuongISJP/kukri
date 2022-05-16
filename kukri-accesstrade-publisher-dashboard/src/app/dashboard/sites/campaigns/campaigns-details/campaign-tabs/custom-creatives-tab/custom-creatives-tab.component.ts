import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { Campaign, CustomCreative, ItemGroup } from '../../../../../../shared/models';

@Component( {
    selector: 'app-custom-creatives-tab',
    templateUrl: './custom-creatives-tab.component.html',
    encapsulation: ViewEncapsulation.None
} )
export class CustomCreativesTabComponent implements OnInit {

    @Input() campaign: Campaign;
    @Input() campaignTabAvailable: boolean;
    @Input() isQuickLink: boolean = false;
    newCustomCreative: CustomCreative = new CustomCreative();

    campaignId: number;
    isCustomCreativeAvailable: boolean;

    constructor() {}

    ngOnInit() {
        this.campaignId = this.campaign.id;
        this.isCustomCreativeAvailable = this.campaignTabAvailable;
        this.newCustomCreative.selectedOriginalCreative =  new ItemGroup( "", undefined );
    }
}
