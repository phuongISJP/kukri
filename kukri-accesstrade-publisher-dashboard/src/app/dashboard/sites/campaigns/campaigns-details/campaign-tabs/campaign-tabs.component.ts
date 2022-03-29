import { Component, ViewEncapsulation, Input  } from '@angular/core';
import { Campaign } from '../../../../../shared/models';
import { affiliationStatus, campaignTab } from '../../../../../shared/constants';
import { CreativeService, SiteService } from 'src/app/shared';

@Component({
  selector: 'app-campaign-tabs',
  templateUrl: './campaign-tabs.component.html',
  styleUrls: ['./campaign-tabs.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class CampaignTabsComponent {

    @Input() campaign: Campaign;
    @Input() campaignStatus: String;

    selectedTabName = '';
    affiliationStatuses: any = affiliationStatus;
    selectedTab: number = 0;
    campaignTab: any = campaignTab;
    selectedCampaignTab: string;
    isCustomCreativeAvailable: boolean;
    isQuickLinkAvailable: boolean;
    isSeoContentAvailable: boolean;
    isProductFeedAvailable: boolean;
    isImageCreativeGroupAvailable: boolean;
    isTextLinksAvailable: boolean;

    constructor( private creativeService: CreativeService,
    private siteService: SiteService ) { }

    ngOnInit() {
        this.selectedTab = 0;
        this.selectedCampaignTab=this.campaignTab.details;
        this.creativeService.listCreativeAvailabilities( this.siteService.getCurrentSiteId(), this.campaign.id )
          .subscribe(( campaign: Campaign ) => {
            this.isCustomCreativeAvailable = campaign.customCreativesAvailable;
            this.isSeoContentAvailable = campaign.seoContentAvailable;
            this.isProductFeedAvailable = campaign.productFeedAvailable;
            this.isImageCreativeGroupAvailable = campaign.imageCreativeGroupAvailable;
            this.isTextLinksAvailable = campaign.textLinksAvailable;
            this.isQuickLinkAvailable = campaign.quickLinkAvailable;
        });
    }

    changeTab(): void {
    }
}
