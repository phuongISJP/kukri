import { Component, OnDestroy, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import {
    Campaign,
    CampaignService,
    campaignStatus,
    CampaignTabService,
    PagesService,
    ReferralService,
    SelectedCampaign,
    SiteService,
    FindCampaignDetailsRequest
} from '../../../shared';
import { Subscription } from 'rxjs/Subscription';

@Component( {
    templateUrl: 'invitation-url.component.html',
} )

export class InvitationUrlComponent implements OnInit, OnDestroy {
    isLoading = false;
    isError = false;
    isAffiliated: boolean;
    campaign: Campaign;
    noImagePath = 'assets/images/no-image.png';

    @ViewChild( 'campaignTabs', { static: true, read: ViewContainerRef })
    viewContainerRef: ViewContainerRef;
    subscriptionSelectedCampaign: Subscription;
    subscriptionClosedTabs: Subscription;

    constructor( private referralService: ReferralService,
                 private campaignService: CampaignService,
                 private campaignTabService: CampaignTabService,
                 private siteService: SiteService,
                 private router: Router,
                 private pageService: PagesService
    ) {
        this.pageService.pageTitle.next( 'Invitation URL' );
    }

    initSubScription() {
        if ( !this.subscriptionClosedTabs ) {
            this.subscriptionClosedTabs = this.campaignTabService.closedTabs.subscribe(
                closed => {
                    this.closeCampaignTabs();
                } );
        }

        if ( !this.subscriptionSelectedCampaign ) {
            this.subscriptionSelectedCampaign = this.campaignTabService.selectedCampaign.subscribe(
                ( selectedCampaign: SelectedCampaign ) => {
                    this.showCampaignTabs( selectedCampaign );
                });
        }
    }

    ngOnInit() {
        this.isError = false;
        this.isLoading = true;
        this.initSubScription();
        const currentSiteId = this.siteService.getCurrentSiteId();
        this.referralService.findReferralCampaignId().subscribe(referralCampaignId => {
            const conditions = new FindCampaignDetailsRequest(referralCampaignId, currentSiteId);
            this.campaignService.getCampaignDetails(conditions).subscribe(
                campaign => {
                    if (campaign.campaignStatus == campaignStatus.running) {
                        this.campaign = campaign;
                        this.isLoading = false;
                        this.showCampaign(this.campaign.id, this.campaign.name);
                    } else {
                        this.isLoading = false;
                    }
                }, error => {
                    this.isLoading = false;
                    this.isError = true;
                });
        }, error => {
            this.isLoading = false;
            this.isError = true;
        } );
    }

    showCampaignTabs( selectedCampaign: SelectedCampaign ) {
        const selectedTab = selectedCampaign.isAffiliated ? 'affiliated' : 'available';
        this.router.navigate( ['/dashboard/sites/campaigns/details/', selectedCampaign.id, selectedTab] );
    }

    closeCampaignTabs() {
        this.viewContainerRef.clear();
    }

    ngOnDestroy() {
        this.subscriptionSelectedCampaign.unsubscribe();
        this.subscriptionClosedTabs.unsubscribe();
    }

    showCampaign( id: number, name: string, tab: string = 'details', isAffiliated: boolean = false, isReferralCampaign: boolean = true ): void {
        const selectedCampaign = new SelectedCampaign( id, name, tab, isAffiliated, isReferralCampaign );
        this.campaignTabService.selectCampaign( selectedCampaign );
    }
}
