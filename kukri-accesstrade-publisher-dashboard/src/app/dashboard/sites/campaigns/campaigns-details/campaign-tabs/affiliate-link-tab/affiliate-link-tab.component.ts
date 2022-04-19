import { Component, Input, OnInit } from '@angular/core';
import { Campaign } from 'src/app/shared';
import { QuickLink, CreativeLinks, TextLink } from '../../../../../../shared/models';
import { CreativeService, SiteService, LocalStorageService, CampaignTabService } from '../../../../../../shared/services';
import { TranslateService } from '@ngx-translate/core';
import { forkJoin } from 'rxjs';
@Component({
  selector: 'app-affiliate-link-tab',
  templateUrl: './affiliate-link-tab.component.html',
  styleUrls: ['./affiliate-link-tab.component.css']
})
export class AffiliateLinkTabComponent implements OnInit {

  @Input() campaign: Campaign;
  @Input() campaignTabAvailable: boolean;

  isLoading: boolean = false;
  alertFailSwitch: boolean;
  campaignId: number;
  siteId: number;
  quickLinkUrl: string;
  creativeLinks: CreativeLinks;
  isCreativeLinksDisplay: boolean;
  quickLink: QuickLink;
  isCjAffiliateCampaign: boolean;
  textLinks: TextLink[];
  isCustomCreativeAvailable: boolean = false;

  constructor( private creativeService: CreativeService, private siteService: SiteService,
               protected localStorageService: LocalStorageService, private translate: TranslateService,
               private campaignTabService: CampaignTabService) {
  }

    ngOnInit() {
        this.isLoading = true;
        this.isCreativeLinksDisplay = false;
        this.siteId = this.siteService.getCurrentSiteId();
        this.campaignId = this.campaign.id;
        this.creativeLinks = new CreativeLinks();
        forkJoin( [this.creativeService.getQuickLink( this.siteId, this.campaignId ),
        this.creativeService.listTextLinks( this.siteId, this.campaignId )]
        ).subscribe( data => {
            this.quickLink = data[0];
            this.quickLinkUrl = data[0].affiliateLink;
            this.textLinks = data[1];
            this.isLoading = false;
        }, error => {
            this.isLoading = false;
        } );
    }

  showCreativeLinks( isSelected: boolean ) {
      if ( isSelected ) {
          this.showCreativeLinksModal();
      } else {
          //this.showFailedAlert();
      }
  }

  customize() {
      this.campaignTabService.closeTabs();
      //this.campaignTabService.selectCampaign( this.campaignId, '', campaignTab.customCreatives, true, this.isCjAffiliateCampaign, this.quickLink.landingUrl, '', '' , null, true);
  
      //const selectedOriginalCreative:Item = new ItemGroup(anchorText, landingUrl);
      //this.campaignTabService.selectCampaign( this.campaignId, this.campaignName, campaignTab.customCreatives, true, this.isCjAffiliateCampaign, landingUrl, '', anchorText , selectedOriginalCreative);
    }

  private showCreativeLinksModal() {
      this.creativeLinks = new CreativeLinks();
      this.translate.get( 'Affiliate Link' ).subscribe(( translatedTitle: string ) => {
          this.creativeLinks.title = translatedTitle;
          this.creativeLinks.affiliateLink = this.quickLink.affiliateLink;
          this.creativeLinks.trackingTemplate = this.quickLink.trackingTemplate;
          this.creativeLinks.finalUrl = this.quickLink.finalUrl;
          this.creativeLinks.isGoogleAdsUrlsVisible = this.quickLink.isGoogleAdsUrlsVisible;
          this.isCreativeLinksDisplay = true;
          this.creativeLinks.isCjAffiliateCampaign = this.isCjAffiliateCampaign;
      });
  }
}
