import { Component, ViewEncapsulation, Input  } from '@angular/core';
import { Campaign } from '../../../../../shared/models';
import { affiliationStatus, campaignTab, customCreativeTabName } from '../../../../../shared/constants';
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
  @Input() campaignTabAvailable: boolean;

  selectedTabName = '';
  selectedTab: number = 0;
  customCreativeTabName = '';
  isAffiliatedCampaign: boolean;
  isCustomCreativeAvailable: boolean;
  isQuickLinkAvailable: boolean;
  isSeoContentAvailable: boolean;
  isProductFeedAvailable: boolean;
  isImageCreativeGroupAvailable: boolean;
  isTextLinksAvailable: boolean;
  affiliationStatuses: any = affiliationStatus;

  constructor( private creativeService: CreativeService,
    private siteService: SiteService ) { }

  ngOnInit() {
    this.selectedTab = 0;
    this.creativeService.listCreativeAvailabilities( this.siteService.getCurrentSiteId(), this.campaign.id )
    .subscribe( ( campaign: Campaign ) => {
      this.isCustomCreativeAvailable = campaign.customCreativesAvailable;
      this.isSeoContentAvailable = campaign.seoContentAvailable;
      this.isProductFeedAvailable = campaign.productFeedAvailable;
      this.isImageCreativeGroupAvailable = campaign.imageCreativeGroupAvailable;
      this.isTextLinksAvailable = campaign.textLinksAvailable;
      this.isQuickLinkAvailable = campaign.quickLinkAvailable;
      this.setCustomCreativeTabName()
    } );
    this.isAffiliatedCampaign = true;
  }

  changeTab(): void {
  }

  setCustomCreativeTabName() {
    if ( this.isCustomCreativeAvailable ) {
      this.customCreativeTabName = customCreativeTabName.customCreative
    }
    else {
      this.customCreativeTabName = customCreativeTabName.editCreative;
    }
  }
}
