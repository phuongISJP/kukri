import {
    Component,
    ComponentFactoryResolver,
    ViewChild,
    ViewContainerRef,
    ComponentFactory,
    OnDestroy, OnInit
} from '@angular/core';
import { Subscription } from 'rxjs/Subscription';
import { SiteService, CampaignTabService, PagesService } from '../../../shared/services';
import { Router } from '@angular/router';
import { Item } from "../../../shared";

@Component( {
    templateUrl: 'campaigns.component.html'
})

export class CampaignsComponent implements OnInit, OnDestroy {
    @ViewChild( 'campaignTabs', { static: true, read: ViewContainerRef })
    viewContainerRef: ViewContainerRef;
    subscriptionSelectedCampaign: Subscription;
    subscriptionClosedTabs: Subscription;

    constructor( private router: Router,
                 private pagesService: PagesService,
                 private campaignTabService: CampaignTabService ) {
        this.pagesService.pageTitle.next( 'Campaigns' );
    }

    ngOnInit() {
        this.subscriptionClosedTabs = this.campaignTabService.closedTabs.subscribe(
            closed => {
                this.closeCampaignTabs();
            } );

        this.subscriptionSelectedCampaign = this.campaignTabService.selectedCampaign.subscribe(
            ( selectedCampaign: {
                id: number,
                name: string,
                tab: string,
                isAffiliated: boolean,
                isCjAffiliateCampaign: boolean,
                landingUrl: string,
                imageUrl: string,
                anchorText: string,
                selectedOriginalCreative: Item,
                isQuickLink: boolean
            } ) => {
                this.showCampaignTabs(
                    selectedCampaign.id,
                    selectedCampaign.name,
                    selectedCampaign.tab,
                    selectedCampaign.isAffiliated,
                    selectedCampaign.isCjAffiliateCampaign,
                    selectedCampaign.landingUrl,
                    selectedCampaign.imageUrl,
                    selectedCampaign.anchorText,
                    selectedCampaign.selectedOriginalCreative,
                    selectedCampaign.isQuickLink );
            } );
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