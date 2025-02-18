import { Component, OnDestroy, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import {
    Campaign,
    CampaignService,
    campaignStatus,
    CampaignTabService,
    FindCampaignDetailsRequest,
    PagesService,
    ReferralService,
    SelectedCampaign,
    SiteService,
} from '../../../shared';
import { of, Subscription } from 'rxjs';
import { AppState } from '../../../store/app.state';
import { Store } from '@ngrx/store';
import { catchError, switchMap } from 'rxjs/operators';
import { selectPublisherCurrency } from "../../../store/selectors/account.selectors";

@Component( {
    templateUrl: 'invitation-url.component.html',
} )

export class InvitationUrlComponent implements OnInit, OnDestroy {
    isLoading = false;
    isError = false;
    isAffiliated: boolean;
    campaign: Campaign;
    noImagePath = 'assets/images/no-image.png';
    currencyCode: string;

    @ViewChild( 'campaignTabs', { static: true, read: ViewContainerRef })
    viewContainerRef: ViewContainerRef;
    subscriptionSelectedCampaign: Subscription;
    subscriptionClosedTabs: Subscription;
    subscriptionGetCurrency: Subscription;

    constructor( private referralService: ReferralService,
                 private campaignService: CampaignService,
                 private campaignTabService: CampaignTabService,
                 private siteService: SiteService,
                 private router: Router,
                 private pageService: PagesService,
                 private store: Store<AppState>
    ) {
        this.pageService.pageTitle.next( 'Invitation URL' );
    }

    initSubscription() {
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
        this.initSubscription();
        this.setCurrency();
        const currentSiteId = this.siteService.getCurrentSiteId();
        this.referralService.findReferralCampaignId().pipe(
            switchMap(referralCampaignId =>
                this.campaignService.getCampaignDetails(new FindCampaignDetailsRequest( referralCampaignId, currentSiteId))
            ),
            catchError(() => {
                this.isError = true;
                return of(null);
            })
        ).subscribe(campaign => {
            this.isLoading = false;
            if (campaign && campaign.campaignStatus === campaignStatus.running) {
                this.campaign = campaign;
                this.showCampaign(this.campaign.id, this.campaign.name);
            }
        });
    }

    setCurrency(): void {
        this.subscriptionGetCurrency = this.store.select( selectPublisherCurrency ).subscribe(
            ( currency: string ) => {
                this.currencyCode = currency;
            }
        );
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
        this.subscriptionGetCurrency.unsubscribe();
    }

    showCampaign( id: number, name: string, tab: string = 'details', isAffiliated: boolean = false, isReferralCampaign: boolean = true ): void {
        const selectedCampaign = new SelectedCampaign( id, name, tab, isAffiliated, isReferralCampaign );
        this.campaignTabService.selectCampaign( selectedCampaign );
    }
}
