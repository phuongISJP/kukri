import { Component, OnInit } from '@angular/core';
import { BaseComponent } from "../../../shared/components/base.component";
import { Site } from "../../../shared/models/account-settings/site.model";
import { CampaignService, ReferralService, SiteService } from "../../../shared/services";
import { Location } from "@angular/common";
import { slider } from "../../../shared/animations/route-transition.animation";
import { Campaign } from "../../../shared/models";
import { env } from "../../../../environments/environment";
import { PublisherAccountService } from "../../../shared/services/account-settings/publisher-account.service";
import { forkJoin } from "rxjs/index";
import { CountryService } from "../../../shared/services/common/country.service";

@Component( {
    selector: 'app-referral-campaign',
    templateUrl: './referral-campaign.component.html',
    styleUrls: ['./referral-campaign.component.css'],
    animations: [slider]
} )
export class ReferralCampaignComponent extends BaseComponent implements OnInit {

    countryCode: string;
    siteId: string = '0';
    referralCampaignId = 0;
    isAffiliated: boolean = false;
    campaignDetails: Campaign;
    influencerInvitationLinkUrl: string = "";
    successMessage : string = "";
    canShowSuccessMessage : boolean = false;

    constructor( private siteService: SiteService,
                 private publisherAccountService: PublisherAccountService,
                 private countryService: CountryService,
                 private campaignService: CampaignService,
                 private referralService: ReferralService,
                 private location: Location ) {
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
                    console.log( isAffiliated );
                    if ( !this.isAffiliated ) {
                        this.campaignService.applyCampaigns( this.siteId, [this.referralCampaignId] )
                            .subscribe(
                                response => {
                                    this.isAffiliated = true;
                                    this.getCampaignDetails();
                                },
                                error => {
                                    console.log( "error when applying affiliation", error );
                                    this.hideLoader();
                                }
                            );
                    } else {
                        this.getCampaignDetails();
                    }
                },
                error => {
                    console.log( "error when getting isAffiliation", error );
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
                        console.log( this.campaignDetails );
                    },
                    error => {
                        this.hideLoader();
                    } )
        } else {
            this.hideLoader();
            console.log( this.campaignDetails );
        }
        this.setReferralLink();
    }

    setReferralLink() {
        forkJoin( [this.countryService.getPublisherCountryCode(), this.publisherAccountService.getHashedPublisherId()] )
            .subscribe( data => {
                this.influencerInvitationLinkUrl = this.generateInfluencerInvitationLinkUrl( data[0].toLowerCase(), encodeURIComponent( data[1] ) );
            }, error => {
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

    onCopyInfluencerLink(isCopied: boolean) {
        this.onCopy(isCopied);
    }

    onCopy( isCopied: boolean ) {
        if ( isCopied ) {
            this.referralService.upsertReferral().subscribe( () => {
                this.copyLink(isCopied);
            }, error => {
            } );
        } else {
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
    }

    closeSuccessMessage() {
        this.canShowSuccessMessage = false;
    }

    back() {
        this.location.back();
    }
}
