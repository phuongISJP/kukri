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
    subscription: Subscription;

    constructor( private componentFactoryResolver: ComponentFactoryResolver, private campaignTabService: CampaignTabService ) {
        this.subscription = campaignTabService.selectedCampaign.subscribe(
            selectedCampaign => {
                this.showCampaign(selectedCampaign.id, selectedCampaign.tab);
            });
    }

    showCampaign(id: number, tab: string) {
        let componentFactory: ComponentFactory<any> = this.componentFactoryResolver.resolveComponentFactory( CampaignTabsComponent );
        let componentRef = this.viewContainerRef.createComponent( componentFactory );
        (componentRef.instance).campaignId = id;
        (componentRef.instance).selectedCampaignTab = tab;
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
}