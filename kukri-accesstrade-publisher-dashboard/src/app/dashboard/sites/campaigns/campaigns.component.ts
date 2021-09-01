import { Component, ComponentFactoryResolver, ViewChild, ViewContainerRef, ComponentFactory } from '@angular/core';
import { Subscription } from 'rxjs/Subscription';
import { siteStatus, campaignTab } from "../../../shared/constants";
import { Site, CustomCreative, Item } from "../../../shared/models";
import { SiteService, CampaignTabService } from '../../../shared/services';
import { CampaignTabsComponent } from './campaign-tabs/campaign-tabs.component';

@Component( {
    templateUrl: 'campaigns.component.html'
})

export class CampaignsComponent {
    @ViewChild( 'campaignTabs', { static: true, read: ViewContainerRef })
    viewContainerRef: ViewContainerRef;
    subscriptionSelectedCampaign: Subscription;
    subscriptionClosedTabs: Subscription;

    constructor( private componentFactoryResolver: ComponentFactoryResolver, private campaignTabService: CampaignTabService ) {
        this.subscriptionSelectedCampaign = campaignTabService.selectedCampaign.subscribe(
            ( selectedCampaign: { id: number, name: string, tab: string, isAffiliated: boolean, isCjAffiliateCampaign: boolean, landingUrl: string, imageUrl: string, anchorText: string, selectedOriginalCreative: Item, isQuickLinkCustom: boolean }) => {
                this.showCampaignTabs( selectedCampaign.id, selectedCampaign.name, selectedCampaign.tab, selectedCampaign.isAffiliated, selectedCampaign.isCjAffiliateCampaign, selectedCampaign.landingUrl, selectedCampaign.imageUrl, selectedCampaign.anchorText, selectedCampaign.selectedOriginalCreative, selectedCampaign.isQuickLinkCustom );
            });

        this.subscriptionClosedTabs = campaignTabService.closedTabs.subscribe(
            closed => {
                this.closeCampaignTabs();
            });
    }

    showCampaignTabs( id: number, name: string, tab: string, isAffiliated: boolean, isCjAffiliateCampaign: boolean, landingUrl: string, imageUrl: string, anchorText: string, selectedOriginalCreative: Item, isQuickLinkCustom: boolean ) {
        if ( this.viewContainerRef.get( 0 ) ) {
            this.closeCampaignTabs();
        }
        let componentFactory: ComponentFactory<any> = this.componentFactoryResolver.resolveComponentFactory( CampaignTabsComponent );
        let componentRef = this.viewContainerRef.createComponent( componentFactory );
        ( componentRef.instance ).campaignId = id;
        ( componentRef.instance ).campaignName = name;
        ( componentRef.instance ).selectedCampaignTab = tab;
        ( componentRef.instance ).isAffiliatedCampaign = isAffiliated;
        ( componentRef.instance ).isCjAffiliateCampaign = isCjAffiliateCampaign;

        if ( tab == campaignTab.customCreatives ) {
            ( componentRef.instance ).newCustomCreative = new CustomCreative( landingUrl, imageUrl, anchorText, selectedOriginalCreative, false, isQuickLinkCustom );
        }
    }

    closeCampaignTabs() {
        this.viewContainerRef.clear();
    }

    ngOnDestroy() {
        this.subscriptionSelectedCampaign.unsubscribe();
        this.subscriptionClosedTabs.unsubscribe();
    }
}