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
import { forkJoin } from "rxjs";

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
    maxContentLengthNeedToShowMoreLess: number = 300;
    showCaseContent: string = "";

    constructor( private siteService: SiteService,
                 private publisherAccountService: PublisherAccountService,
                 private countryService: CountryService,
                 private campaignService: CampaignService,
                 private referralService: ReferralService,
                 private location: Location) {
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
            },
            error => {
                this.hideLoader();
            }
        )
    }

    generateAffiliation() {
        this.campaignService.isAffiliated( this.referralCampaignId, Number( this.siteId ) )
            .subscribe(
                isAffiliated => {
                    this.isAffiliated = Boolean( isAffiliated );
                    if ( this.isAffiliated ) {
                        this.getCampaignDetails();
                    } else {
                        this.campaignService.applyCampaigns( this.siteId, [this.referralCampaignId] )
                            .subscribe( () => {
                                    this.isAffiliated = true;
                                    this.getCampaignDetails();
                                },
                                error => {
                                    this.hideLoader();
                                }
                            );
                    }
                },
                error => {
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
                        this.setShowCaseContent();
                        this.setReferralLink();
                        this.setCurrency();
                        this.hideLoader();
                    },
                    () => {
                        this.hideLoader();
                    } )
        } else {
            this.hideLoader();
        }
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

    setCurrency(): void {
        this.publisherAccountService.getCurrency()
            .subscribe( ( currency: string ) => {
                    this.currencyCode = currency;
                }
            );
    }

    onCopy( isCopied: boolean ) {
        if ( isCopied ) {
            this.referralService.upsertReferral()
                .subscribe( () => {
                    this.copyLink( isCopied );
                } );
        }
    }

    onCopyInfluencerLink( isCopied: boolean ) {
        this.onCopy( isCopied );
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

    setShowCaseContent() {
        if ( this.campaignDetails.description && this.campaignDetails.description.length > this.maxContentLengthNeedToShowMoreLess ) {
            this.showCaseContent = this.campaignDetails.description.substring( 0, this.maxContentLengthNeedToShowMoreLess ) + '...';
        }
    };

    back() {
        this.location.back();
    }
}
