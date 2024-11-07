import { Component, ComponentFactoryResolver, ViewChild, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { campaignStatus } from "../../../shared/constants";
import { Campaign, FindCampaignDetailsRequest } from '../../../shared/models';
import { CampaignService, CampaignTabService, ReferralService, SiteService } from '../../../shared/services';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { Subscription } from 'rxjs/Subscription';

@Component( {
    templateUrl: 'invitation-url.component.html',
} )

export class InvitationUrlComponent {
    isLoading: boolean = false;
    isError: boolean = false;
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
        private componentFactoryResolver: ComponentFactoryResolver,
        private router: Router,
    ) {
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
                ( selectedCampaign: { id: number, name: string, tab: string, isAffiliated: boolean, landingUrl: string, imageUrl: string, anchorText: string }) => {
                    this.showCampaignTabs( selectedCampaign.id, selectedCampaign.name, selectedCampaign.tab, selectedCampaign.isAffiliated );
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

    showCampaignTabs( id: number, name: string, tab: string, isAffiliated: boolean ) {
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

    showCampaign( id: number, name: string, tab: string = 'details', isAffiliated: boolean = false, isReferralCampaign: boolean = true ): void {
        this.campaignTabService.selectCampaign( id, name, tab, isAffiliated, isReferralCampaign );
    }
}