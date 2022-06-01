import { Component, Input, OnInit, Output, EventEmitter, ViewEncapsulation } from '@angular/core';
import { forkJoin } from 'rxjs';
import { creativeType } from '../../../../../../shared/constants';
import { Campaign, QuickLink, TextLink, ShowCreative } from '../../../../../../shared/models';
import { CreativeService, SiteService } from '../../../../../../shared/services';

@Component( {
    selector: 'app-affiliate-link-tab',
    templateUrl: './affiliate-link-tab.component.html',
    styleUrls: ['./affiliate-link-tab.component.css'],
    encapsulation: ViewEncapsulation.None
})
export class AffiliateLinkTabComponent implements OnInit {

    @Input() campaign: Campaign;
    @Output() showCreativeDetails = new EventEmitter();
    @Input() isCustomCreativeAvailable: boolean= false;

    isLoading: boolean = false;
    isFailed: boolean = false;
    campaignId: number;
    siteId: number;
    quickLink: QuickLink;
    textLinks: TextLink[];
    creativeTypeQuickLink: number = creativeType.quickLink;
    creativeTypeText: number = creativeType.text;

    constructor( private creativeService: CreativeService, private siteService: SiteService ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.siteId = this.siteService.getCurrentSiteId();
        this.campaignId = this.campaign.id;
        forkJoin( [this.creativeService.getQuickLink( this.siteId, this.campaignId ),
        this.creativeService.listTextLinks( this.siteId, this.campaignId )] ).subscribe(
            data => {
                this.quickLink = data[0];
                this.textLinks = data[1];
                this.isLoading = false;
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            }
            );
    }

    showDetails( creativeType: number, creative: any, isQuickLink: boolean ) {
        this.showCreativeDetails.emit( new ShowCreative( this.campaignId, this.campaign.campaignStatus, creativeType, creative, this.isCustomCreativeAvailable, isQuickLink ) );
    }
}
