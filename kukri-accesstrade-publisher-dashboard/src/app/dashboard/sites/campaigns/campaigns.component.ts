import { Component, OnDestroy, ViewChild, ViewContainerRef } from '@angular/core';
import { Subscription } from 'rxjs/Subscription';
import { CampaignTabService, PagesService, SelectedCampaign } from '../../../shared';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '../../../store/app.state';

@Component( {
    templateUrl: 'campaigns.component.html'
} )

export class CampaignsComponent implements OnDestroy {
    @ViewChild( 'campaignTabs', { static: true, read: ViewContainerRef } )
    viewContainerRef: ViewContainerRef;
    subscriptions: Subscription[] = [];

    constructor(
        protected campaignTabService: CampaignTabService,
        private router: Router,
        private store: Store<AppState>,
        private pagesService: PagesService,
    ) {
        this.pagesService.pageTitle.next( 'Campaigns' );
        this.subscriptions.push( campaignTabService.closedTabs.subscribe(
            closed => {
                this.closeCampaignTabs();
            } ) );
        this.subscriptions.push( campaignTabService.selectedCampaign.subscribe(
            ( selectedCampaign: SelectedCampaign ) => {
                this.showCampaignTabs( selectedCampaign );
            } ) );
    }

    showCampaignTabs( selectedCampaign: SelectedCampaign ) {
        const selectedTab = selectedCampaign.isAffiliated ? 'affiliated' : 'available';
        this.router.navigate( ['/dashboard/sites/campaigns/details/', selectedCampaign.id, selectedTab] );
    }

    closeCampaignTabs() {
        this.viewContainerRef.clear();
    }

    ngOnDestroy() {
        this.subscriptions.forEach( subscription => {
            if ( subscription ) {
                subscription.unsubscribe();
            }
        } );
    }
}
