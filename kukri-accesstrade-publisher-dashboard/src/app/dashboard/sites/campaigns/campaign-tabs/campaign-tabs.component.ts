import { Component, ViewChild, ViewContainerRef, ComponentFactory, ComponentFactoryResolver } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { campaignTab } from "../../../../shared/constants";
import { Campaign, CustomCreative } from "../../../../shared/models";
import { ScrollService, CampaignTabService, CreativeService, SiteService, LocalStorageService } from "../../../../shared/services";
import { ShowCampaignDetailsComponent } from './show-campaign-details/show-campaign-details.component';
import { ListBannersComponent } from './list-banners/list-banners.component';
import { ListTextLinksComponent } from './list-text-links/list-text-links.component';
import { ListCustomCreativesComponent } from './list-custom-creatives/list-custom-creatives.component';
import { ShowProductFeedComponent } from './show-product-feed/show-product-feed.component';
import { ShowSeoContentComponent } from './show-seo-content/show-seo-content.component';
import { ShowQuickLinkComponent } from './show-quick-link/show-quick-link.component';
import { AppComponent } from '../../../../app.component';
import { TranslateService } from '@ngx-translate/core';
import { TutorialContainingPageBaseComponent } from "../../../tutorial-containing-page-base/tutorial-containing-page-base.component";

@Component( {
    templateUrl: 'campaign-tabs.component.html'
})

export class CampaignTabsComponent  extends TutorialContainingPageBaseComponent {
    @ViewChild( 'campaignTabContent', { static: true, read: ViewContainerRef })
    viewContainerRef: ViewContainerRef;
    campaignTab: any = campaignTab;
    selectedCampaignTab: string;
    campaignId: number;
    campaignName: string;
    isAffiliatedCampaign: boolean;
    newCustomCreative: CustomCreative = new CustomCreative();
    isCustomCreativeAvailable: boolean;
    isSeoContentAvailable: boolean;
    isProductFeedAvailable: boolean;
    isModalOpened: boolean;
    isImageCreativeGroupAvailable: boolean;
    isTextLinksAvailable: boolean;
    isQuickLinkAvailable : boolean;
    isCjAffiliateCampaign: boolean;

    constructor(
        private componentFactoryResolver: ComponentFactoryResolver,
        private scrollService: ScrollService,
        private campaignTabService: CampaignTabService,
        private creativeService: CreativeService,
        private siteService: SiteService,
        private translate: TranslateService,
        protected localStorageService: LocalStorageService) {
        super(localStorageService);
    }

    ngOnInit() {
        this.scrollService.disable();
        this.creativeService.listCreativeAvailabilities( this.siteService.getCurrentSiteId(), this.campaignId )
            .subscribe(( campaign: Campaign ) => {
                console.log(campaign);
                this.isCustomCreativeAvailable = campaign.customCreativesAvailable;
                this.isSeoContentAvailable = campaign.seoContentAvailable;
                this.isProductFeedAvailable = campaign.productFeedAvailable;
                this.isImageCreativeGroupAvailable = campaign.imageCreativeGroupAvailable;
                this.isTextLinksAvailable = campaign.textLinksAvailable;
                this.isQuickLinkAvailable = campaign.quickLinkAvailable;

                this.switchTab();
            });
    }

    switchTab() {
        this.viewContainerRef.clear();

        let componentFactory: ComponentFactory<any>;
        switch ( this.selectedCampaignTab ) {
            case this.campaignTab.details:
                this.resetCustomCreative();
                componentFactory = this.componentFactoryResolver.resolveComponentFactory( ShowCampaignDetailsComponent );
                break;
            case this.campaignTab.banners:
                this.resetCustomCreative();
                componentFactory = this.componentFactoryResolver.resolveComponentFactory( ListBannersComponent );
                break;
            case this.campaignTab.textLinks:
                this.resetCustomCreative();
                componentFactory = this.componentFactoryResolver.resolveComponentFactory( ListTextLinksComponent );
                break;
            case this.campaignTab.customCreatives:
                componentFactory = this.componentFactoryResolver.resolveComponentFactory( ListCustomCreativesComponent );
                break;
            case this.campaignTab.productFeed:
                this.resetCustomCreative();
                componentFactory = this.componentFactoryResolver.resolveComponentFactory( ShowProductFeedComponent );
                break;
            case this.campaignTab.seoContent:
                this.resetCustomCreative();
                componentFactory = this.componentFactoryResolver.resolveComponentFactory( ShowSeoContentComponent );
                break;
            case this.campaignTab.affiliateLink:
                this.resetCustomCreative();
                componentFactory = this.componentFactoryResolver.resolveComponentFactory( ShowQuickLinkComponent );
                break;
            default:
                this.resetCustomCreative();
                componentFactory = this.componentFactoryResolver.resolveComponentFactory( ShowCampaignDetailsComponent );
                break;
        }

        let componentRef = this.viewContainerRef.createComponent( componentFactory );
        ( componentRef.instance ).campaignId = this.campaignId;

        if ( this.selectedCampaignTab == this.campaignTab.textLinks || this.selectedCampaignTab == this.campaignTab.banners ) {
            ( componentRef.instance ).campaignName = this.campaignName;
            ( componentRef.instance ).isCustomCreativeAvailable = this.isCustomCreativeAvailable;
        }

        if ( this.selectedCampaignTab == this.campaignTab.customCreatives ) {
            ( componentRef.instance ).newCustomCreative = this.newCustomCreative;
            ( componentRef.instance ).isCustomCreativeAvailable = this.isCustomCreativeAvailable;
        }

        if ( this.selectedCampaignTab == this.campaignTab.details ) {
            ( componentRef.instance ).isQuickLinkAvailable = this.isQuickLinkAvailable;
        }

        if ( this.selectedCampaignTab == this.campaignTab.details ||
             this.selectedCampaignTab == this.campaignTab.affiliateLink ||
             this.selectedCampaignTab == this.campaignTab.textLinks ||
             this.selectedCampaignTab == this.campaignTab.customCreatives ||
             this.selectedCampaignTab == this.campaignTab.banners ) {
                ( componentRef.instance ).isCjAffiliateCampaign = this.isCjAffiliateCampaign;
             }
    }

    showTab( tab: string ) {
        this.selectedCampaignTab = tab;
        this.switchTab();
    }

    close() {
        this.scrollService.enable();
        this.campaignTabService.closeTabs();
        this.endApplyCampaignTutorial();
    }

    private resetCustomCreative(){
        this.newCustomCreative = new CustomCreative();
    }
}