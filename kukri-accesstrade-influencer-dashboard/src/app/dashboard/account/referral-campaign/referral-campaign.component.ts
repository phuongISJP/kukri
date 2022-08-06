import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { BaseComponent } from "../../../shared/components/base.component";
import { Site } from "../../../shared/models/account-settings/site.model";
import {
    CampaignService,
    CountryService,
    PublisherAccountService,
    ReferralService,
    SiteService
} from "../../../shared/services";
import { Location } from "@angular/common";
import { Campaign } from "../../../shared/models";
import { env } from "../../../../environments/environment";
import { forkJoin } from "rxjs/index";

@Component( {
    selector: 'app-referral-campaign',
    templateUrl: './referral-campaign.component.html',
    styleUrls: ['./referral-campaign.component.css']
} )
export class ReferralCampaignComponent extends BaseComponent implements OnInit {

    countryCode: string;
    siteId: string = '0';
    referralCampaignId = 0;
    isAffiliated: boolean = false;
    campaignDetails: Campaign;
    influencerInvitationLinkUrl: string = "";
    successMessage: string = "";
    canShowSuccessMessage: boolean = false;
    currencyCode: string = "";
    showMessageDuration: number = 5 * 1000;
    contentHeight: number = 200;

    constructor( private siteService: SiteService,
                 private publisherAccountService: PublisherAccountService,
                 private countryService: CountryService,
                 private campaignService: CampaignService,
                 private referralService: ReferralService,
                 private location: Location,
                 private ref: ChangeDetectorRef) {
        super();
        this.siteId = this.siteService.getCurrentSiteId();
    }

    ngOnInit() {
        this.initializeReferralCampaign();
    }

    onSocialMediaChanged( site: Site ) {
        this.siteId = site.id.toString();
        this.generateAffiliation();
    }

    initializeReferralCampaign() {
        this.showLoader();
        this.referralService.findReferralCampaignId().subscribe(
            campaignId => {
                this.referralCampaignId = campaignId;
                this.generateAffiliation();
            }
        )
    }

    generateAffiliation() {
        this.campaignService.isAffiliated( this.referralCampaignId, Number( this.siteId ) )
            .subscribe(
                isAffiliated => {
                    this.isAffiliated = Boolean( isAffiliated );
                    if ( !this.isAffiliated ) {
                        this.campaignService.applyCampaigns( this.siteId, [this.referralCampaignId] )
                            .subscribe( () => {
                                    this.isAffiliated = true;
                                    this.getCampaignDetails();
                                },
                                error => {
                                    console.log( "Error when applying affiliation", error );
                                    this.hideLoader();
                                }
                            );
                    } else {
                        this.getCampaignDetails();
                    }
                },
                error => {
                    console.log( "Error when getting isAffiliation", error );
                    this.hideLoader();
                }
            );
    }

    getCampaignDetails() {
        if ( !this.campaignDetails ) {
            this.campaignService.getCampaignDetails( Number( this.siteId ), this.referralCampaignId )
                .subscribe(
                    campaignDetails => {
                        this.campaignDetails = campaignDetails;
                        this.hideLoader();
                    },
                    () => {
                        this.hideLoader();
                    } )
        } else {
            this.hideLoader();
        }
        this.setReferralLink();
        this.setCurrency();
    }

    setReferralLink() {
        forkJoin( [this.countryService.getPublisherCountryCode(), this.publisherAccountService.getHashedPublisherId()] )
            .subscribe( data => {
                this.influencerInvitationLinkUrl = this.generateInfluencerInvitationLinkUrl( data[0].toLowerCase(), encodeURIComponent( data[1] ) );
            } );
    }

    generateInfluencerInvitationLinkUrl( countryCode: String, encodedHashedPublisherId: string ) {
        return this.getInfluencerDashboardUrl() + "/#/sign-in?" + this.appendParametersForInfluencerReferral( countryCode, encodedHashedPublisherId );
    }

    getInfluencerDashboardUrl() {
        return env.influencerDashboardUrl;
    }

    appendParametersForInfluencerReferral( countryCode: String, encodedHashedPublisherId: string ) {
        return "country=" + countryCode.toLowerCase() + "&" + "referral_id=" + encodedHashedPublisherId;
    }

    onCopyInfluencerLink( isCopied: boolean ) {
        this.onCopy( isCopied );
    }

    onCopy( isCopied: boolean ) {
        if ( isCopied ) {
            this.referralService.upsertReferral()
                .subscribe( () => {
                    this.copyLink( isCopied );
                } );
        }
    }

    copyLink( $isCopied: boolean ) {
        if ( $isCopied ) {
            this.showSuccessMessage( 'Link copied successful!' );
        }
    }

    showSuccessMessage( message ) {
        this.successMessage = message;
        this.canShowSuccessMessage = true;
        this.setTimeOutForShowMessage();
    }

    setTimeOutForShowMessage() {
        setTimeout( () => {
            this.canShowSuccessMessage = false;
        }, this.showMessageDuration );
    }

    closeSuccessMessage() {
        this.canShowSuccessMessage = false;
    }

    setCurrency(): void {
        this.publisherAccountService.getCurrency()
            .subscribe( ( currency: string ) => {
                    this.currencyCode = currency;
                }
            );
    }

    shouldEnableShowMoreLess() {
        let element = document.getElementById( "campaignContentId" );
        return element.offsetHeight > (this.contentHeight - 1);
    };

    ngAfterViewChecked() {
        this.ref.detectChanges();
    }

    back() {
        this.location.back();
    }
}
