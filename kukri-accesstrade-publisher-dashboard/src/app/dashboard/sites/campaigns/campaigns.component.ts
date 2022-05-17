import { Component, ComponentFactoryResolver, ViewChild, ViewContainerRef, ComponentFactory } from '@angular/core';
import { Subscription } from 'rxjs/Subscription';
import { siteStatus, campaignTab } from "../../../shared/constants";
import { Site, CustomCreative, Item } from "../../../shared/models";
import { SiteService, CampaignTabService } from '../../../shared/services';
import { Router } from '@angular/router';

@Component( {
    templateUrl: 'campaigns.component.html'
})

export class CampaignsComponent {
    @ViewChild( 'campaignTabs', { static: true, read: ViewContainerRef })
    viewContainerRef: ViewContainerRef;
    subscriptionSelectedCampaign: Subscription;
    subscriptionClosedTabs: Subscription;

    constructor( private componentFactoryResolver: ComponentFactoryResolver, private campaignTabService: CampaignTabService, private router: Router, ) {

        this.subscriptionClosedTabs = campaignTabService.closedTabs.subscribe(
            closed => {
                this.closeCampaignTabs();
            });
        
        this.subscriptionSelectedCampaign = campaignTabService.selectedCampaign.subscribe(
                ( selectedCampaign: { id: number, name: string, tab: string, isAffiliated: boolean, isCjAffiliateCampaign: boolean, landingUrl: string, imageUrl: string, anchorText: string, selectedOriginalCreative: Item, isQuickLink: boolean }) => {
                    this.showCampaignTabs( selectedCampaign.id, selectedCampaign.name, selectedCampaign.tab, selectedCampaign.isAffiliated, selectedCampaign.isCjAffiliateCampaign, selectedCampaign.landingUrl, selectedCampaign.imageUrl, selectedCampaign.anchorText, selectedCampaign.selectedOriginalCreative, selectedCampaign.isQuickLink );
                });
    }

    showCampaignTabs( id: number, name: string, tab: string, isAffiliated: boolean, isCjAffiliateCampaign: boolean, landingUrl: string, imageUrl: string, anchorText: string, selectedOriginalCreative: Item, isQuickLink: boolean ) {
        const selectedTab = isAffiliated ? 'affiliated' : 'available';
        this.router.navigate( ['/dashboard/sites/campaigns/details/', id, selectedTab] );
    }

    closeCampaignTabs() {
        this.viewContainerRef.clear();
    }

    ngOnDestroy() {
        this.subscriptionSelectedCampaign.unsubscribe();
        this.subscriptionClosedTabs.unsubscribe();
    }
}