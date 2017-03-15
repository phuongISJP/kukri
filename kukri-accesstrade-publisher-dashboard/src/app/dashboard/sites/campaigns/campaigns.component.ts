import { Component, ComponentFactoryResolver, ViewChild, ViewContainerRef, ComponentFactory } from '@angular/core';
import { Subscription } from 'rxjs/Subscription';
import { siteStatus } from "../../../shared/constants";
import { Site } from "../../../shared/models";
import { SiteService, CampaignTabService } from '../../../shared/services';
import { CampaignTabsComponent } from './campaign-tabs/campaign-tabs.component';

@Component( {
    templateUrl: 'campaigns.component.html'
})

export class CampaignsComponent {
    @ViewChild( 'campaignTabs', { read: ViewContainerRef })
    viewContainerRef: ViewContainerRef;
    subscriptionSelectedCampaign: Subscription;
    subscriptionClosedTabs: Subscription;

    constructor( private componentFactoryResolver: ComponentFactoryResolver, private campaignTabService: CampaignTabService ) {
        this.subscriptionSelectedCampaign = campaignTabService.selectedCampaign.subscribe(
            ( selectedCampaign: { id: number, name: string, tab: string }) => {
                this.showCampaignTabs( selectedCampaign.id, selectedCampaign.name, selectedCampaign.tab );
            });

        this.subscriptionClosedTabs = campaignTabService.closedTabs.subscribe(
            closed => {
                this.closeCampaignTabs();
            });
    }

    showCampaignTabs( id: number, name: string, tab: string ) {
        let componentFactory: ComponentFactory<any> = this.componentFactoryResolver.resolveComponentFactory( CampaignTabsComponent );
        let componentRef = this.viewContainerRef.createComponent( componentFactory );
        ( componentRef.instance ).campaignId = id;
        ( componentRef.instance ).campaignName = name;
        ( componentRef.instance ).selectedCampaignTab = tab;
    }

    closeCampaignTabs() {
        this.viewContainerRef.clear();
    }

    ngOnDestroy() {
        this.subscriptionSelectedCampaign.unsubscribe();
        this.subscriptionClosedTabs.unsubscribe();
    }
}