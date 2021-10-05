import { Component, ComponentFactoryResolver, ViewChild, ViewContainerRef, ComponentFactory } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { ReferralService, PublisherAccountService, CountryService, SiteService, CampaignService, CampaignTabService } from '../../../shared/services';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { env } from '../../../../environments/environment';
import { referralInvitationURLByCountryCode, EMPTY, campaignStatus } from "../../../shared/constants";
import { Item, Campaign } from "../../../shared/models";
import { CampaignTabsComponent } from '../../sites/campaigns/campaign-tabs/campaign-tabs.component';
@Component( {
    templateUrl: 'invitation-url.component.html',
} )

export class InvitationUrlComponent {
    isLoading: boolean = false;
    isError: boolean = false;
    isAffiliated: boolean;
    alertFailSwitch: boolean;
    alertCopiedSwitch: boolean;
    alertAffiliatedSwitch: boolean;
    hashedPublisherId: string;
    invitationLinkUrl: string;
    publisherInvitationLinkUrl: string;
    influencerInvitationLinkUrl: string;
    isEnabledInfluencerReferral: boolean;
    campaign: Campaign;
    noImagePath = 'assets/images/no-image.png';

    @ViewChild( 'campaignTabs', { static: true, read: ViewContainerRef })
    viewContainerRef: ViewContainerRef;
    subscriptionSelectedCampaign: Subscription;
    subscriptionClosedTabs: Subscription;

    constructor( private referralService: ReferralService,
        private publisherAccountService: PublisherAccountService,
        private countryService: CountryService,
        private campaignService: CampaignService,
        private campaignTabService: CampaignTabService,
        private siteService: SiteService,
        private componentFactoryResolver: ComponentFactoryResolver,
        private route: ActivatedRoute
    ) {
    }

    initSubScription() {
        if ( !this.subscriptionSelectedCampaign ) {
            this.subscriptionSelectedCampaign = this.campaignTabService.selectedCampaign.subscribe(
                ( selectedCampaign: { id: number, name: string, tab: string, isAffiliated: boolean, landingUrl: string, imageUrl: string, anchorText: string } ) => {
                    this.showCampaignTabs( selectedCampaign.id, selectedCampaign.name, selectedCampaign.tab, selectedCampaign.isAffiliated );
                } );
        }

        if ( !this.subscriptionClosedTabs ) {
            this.subscriptionClosedTabs = this.campaignTabService.closedTabs.subscribe(
                closed => {
                    this.closeCampaignTabs();
                } );
        }
    }

    ngOnInit() {
        this.isError = false;
        this.isLoading = true;
        this.initSubScription();
        let currentSiteId = this.siteService.getCurrentSiteId();
        this.referralService.findReferralCampaignId().subscribe( referralCampaignId => {
            forkJoin( [this.campaignService.getCampaignDetails( currentSiteId, referralCampaignId ),
                       this.campaignService.isAffiliated(referralCampaignId, currentSiteId),
                       this.campaignService.findCampaignStatus( referralCampaignId ),
                       this.campaignService.isEnabledInfluencerReferral( referralCampaignId )] ).subscribe( campaignData => {
               if ( campaignData[2] == campaignStatus.running ) {
                   this.campaign = campaignData[0];
                   this.isAffiliated = campaignData[1];
                   this.isEnabledInfluencerReferral = campaignData[3];
                   if ( this.isAffiliated ) {
                       forkJoin( [this.countryService.getPublisherCountryCode(), this.publisherAccountService.getHashedPublisherId()] )
                           .subscribe( data => {
                               this.checkAlertAffiliatedSwitch();
                               this.publisherInvitationLinkUrl = this.generatePublisherInvitationLinkUrl( data[0].toLowerCase(), encodeURIComponent( data[1] ) );
                               this.influencerInvitationLinkUrl = this.generateInfluencerInvitationLinkUrl( data[0].toLowerCase(), encodeURIComponent( data[1] ) );
                               this.isLoading = false;
                           }, error => {
                               this.showFailedAlert();
                               this.isLoading = false;
                               this.isError = true;
                           } );
                   } else {
                       this.isLoading = false;
                       this.showCampaign(this.campaign.id, this.campaign.name);
                   }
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

    generatePublisherInvitationLinkUrl( countryCode: String, encodedHashedPublisherId: string ) {
        let referralInvitationURL: string = EMPTY;
        if ( this.isProductionGlobalDashboard() ) {
            let countryReferralInvitationURL: Item = referralInvitationURLByCountryCode.find( item => item.name === countryCode );
            referralInvitationURL = countryReferralInvitationURL.value.toString();
        } else{
            referralInvitationURL = this.getCurrentUrl();
        }
        return referralInvitationURL + "/#/sign-up?" + this.appendParameters( countryCode, encodedHashedPublisherId );
    }

    generateInfluencerInvitationLinkUrl( countryCode: String, encodedHashedPublisherId: string ) {
        return this.getInfluencerDashboardUrl() + "/#/sign-in?" + this.appendParametersForInfluencerReferral( countryCode, encodedHashedPublisherId );
    }

    appendParameters( countryCode: String, encodedHashedPublisherId: string ) {
        let countryParameter: string = EMPTY;
        if ( this.isCountrySelectionEnabled() ) {
            countryParameter = "country=" + countryCode.toLowerCase() + "&";
        }
        return countryParameter + "referral_id=" + encodedHashedPublisherId;
    }

    appendParametersForInfluencerReferral( countryCode: String, encodedHashedPublisherId: string ) {
        return "country=" + countryCode.toLowerCase() + "&" + "referral_id=" + encodedHashedPublisherId;
    }

    onCopyPublisherLink(isCopied: boolean) {
        this.invitationLinkUrl = this.publisherInvitationLinkUrl;
        this.onCopy(isCopied);
    }

    onCopyInfluencerLink(isCopied: boolean) {
        this.invitationLinkUrl = this.influencerInvitationLinkUrl;
        this.onCopy(isCopied);
    }

    onCopy( isCopied: boolean ) {
        if ( isCopied ) {
            this.referralService.upsertReferral().subscribe( () => {
                this.showCopiedAlert();
            }, error => {
                this.showFailedAlert();
            } );
        } else {
            this.showFailedAlert();
        }
    }

    getCurrentUrl() {
        const port: string = window.location.port;
        return document.location.protocol + '//' + window.location.hostname + ( port ? ':' + port : '' );
    }

    showFailedAlert() {
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    showCopiedAlert() {
        this.alertCopiedSwitch = !this.alertCopiedSwitch;
    }

    isCountrySelectionEnabled(): boolean {
        return env.isCountrySelectionEnabled;
    }

    isProductionGlobalDashboard(): boolean {
        return env.isProductionGlobalDashboard;
    }

    getInfluencerDashboardUrl() {
        return env.influencerDashboardUrl;
    }

    showCampaignTabs( id: number, name: string, tab: string, isAffiliated: boolean ) {
        let componentFactory: ComponentFactory<any> = this.componentFactoryResolver.resolveComponentFactory( CampaignTabsComponent );
        let componentRef = this.viewContainerRef.createComponent( componentFactory );
        ( componentRef.instance ).campaignId = id;
        ( componentRef.instance ).campaignName = name;
        ( componentRef.instance ).selectedCampaignTab = tab;
        ( componentRef.instance ).isAffiliatedCampaign = isAffiliated;
    }

    closeCampaignTabs() {
        this.viewContainerRef.clear();
    }

    ngOnDestroy() {
        this.subscriptionSelectedCampaign.unsubscribe();
        this.subscriptionClosedTabs.unsubscribe();
    }

    showCampaign( id: number, name: string, tab: string = 'details', isAffiliated: boolean = false ): void {
        this.campaignTabService.selectCampaign( id, name, tab, isAffiliated );
    }

    checkAlertAffiliatedSwitch() {
        this.route.queryParams.subscribe((params) => {
            if (params.hasOwnProperty('alertAffiliatedSwitch')) {
                this.alertAffiliatedSwitch = true;
            }
        });
    }
}