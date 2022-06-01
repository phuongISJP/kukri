import { Component, ViewEncapsulation, Input, Output, EventEmitter } from '@angular/core';
import { Campaign, ShowCreative } from '../../../../../shared/models';
import { affiliationStatus, campaignTab, customCreativeTabName } from '../../../../../shared/constants';
import { CreativeService, SiteService } from 'src/app/shared';

@Component( {
    selector: 'app-campaign-tabs',
    templateUrl: './campaign-tabs.component.html',
    styleUrls: ['./campaign-tabs.component.css'],
    encapsulation: ViewEncapsulation.None
})
export class CampaignTabsComponent {

    @Input() campaign: Campaign;
    @Input() selectedTab: number = 0;
    @Output() showCreativeDetails = new EventEmitter();

    selectedTabName = '';
    customCreativeTabName = '';
    isAffiliatedCampaign: boolean;
    isCustomCreativeAvailable: boolean;
    isQuickLinkAvailable: boolean;
    isSeoContentAvailable: boolean;
    isProductFeedAvailable: boolean;
    isImageCreativeGroupAvailable: boolean;
    isTextLinksAvailable: boolean;
    affiliationStatuses: any = affiliationStatus;
    isLoading: boolean = false;

    constructor( private creativeService: CreativeService,
        private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;
        this.creativeService.listCreativeAvailabilities( this.siteService.getCurrentSiteId(), this.campaign.id )
            .subscribe(( campaign: Campaign ) => {
                this.isCustomCreativeAvailable = campaign.customCreativesAvailable;
                this.isSeoContentAvailable = campaign.seoContentAvailable;
                this.isProductFeedAvailable = campaign.productFeedAvailable;
                this.isImageCreativeGroupAvailable = campaign.imageCreativeGroupAvailable;
                this.isTextLinksAvailable = campaign.textLinksAvailable;
                this.isQuickLinkAvailable = campaign.quickLinkAvailable;
                this.setCustomCreativeTabName();
                this.isAffiliatedCampaign = this.campaign.affiliationStatus === this.affiliationStatuses.approved;
                this.isLoading = false;
            }, error => {
                this.isLoading = false;
            });
    }

    setCustomCreativeTabName() {
        if ( this.isCustomCreativeAvailable ) {
            this.customCreativeTabName = customCreativeTabName.customCreative
        }
        else {
            this.customCreativeTabName = customCreativeTabName.editCreative;
        }
    }

    showDetails( creative: ShowCreative ) {
        this.showCreativeDetails.emit( creative );
    }
}
