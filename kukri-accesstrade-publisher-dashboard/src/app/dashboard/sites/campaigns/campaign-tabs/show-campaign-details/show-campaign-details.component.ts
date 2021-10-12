import { Component } from '@angular/core';
import { Response } from "@angular/http";
import { env } from '../../../../../../environments/environment';
import { localStorageName, defaultPopupOptions, defaultPopupActionsButtonName, campaignTab } from "../../../../../shared/constants/";
import { Campaign, PopupConfiguration, QuickLink, CreativeLinks } from '../../../../../shared/models';
import { CampaignService, SiteService, LocalStorageService, PublisherAccountService, CreativeService, CampaignTabService } from '../../../../../shared/services';
import { TranslateService } from '@ngx-translate/core';
import {
    affiliationStatus,
    budgetType,
    ResponseMessageAfterApplyCampaign,
    ResponseStatusCodes,
    selfConversionRestriction
} from '../../../../../shared/constants';
import { Router } from '@angular/router';
import { TutorialContainingPageBaseComponent } from "../../../../tutorial-containing-page-base/tutorial-containing-page-base.component";

@Component( {
    templateUrl: 'show-campaign-details.component.html'
})

export class ShowCampaignDetailsComponent extends TutorialContainingPageBaseComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;
    isApplied: boolean;
    campaignId: number;
    campaign: Campaign;
    affiliationStatus: any = affiliationStatus;
    selfConversionRestriction: any = selfConversionRestriction;
    budgetType: any = budgetType;
    responseMessage: string;
    isApplicationConfirmationPopupAllowed: boolean;
    applicationConfirmationPopupConfiguration: PopupConfiguration;
    currencyCode: string;
    quickLinkUrl: string;
    alertFailSwitch: boolean;
    firstCampaignAffiliationPopupConfiguration: PopupConfiguration;
    isfirstCampaignAffiliationPopupAllowed: boolean;
    isFirstCampaign: boolean = false;
    isQuickLinkAvailable: boolean = false;
    creativeLinks: CreativeLinks;
    isCreativeLinksDisplay: boolean;
    quickLink: QuickLink;
    isCjAffiliateCampaign: boolean;

    constructor( private campaignService: CampaignService, private siteService: SiteService,
            protected localStorageService: LocalStorageService,
            private publisherAccountService: PublisherAccountService,
            private creativeService: CreativeService,
            private router: Router, private translate: TranslateService,
            private campaignTabService: CampaignTabService) {
        super(localStorageService);
    }

    ngOnInit() {
        this.isLoading = true;
        this.isApplicationConfirmationPopupAllowed = false;
        this.isfirstCampaignAffiliationPopupAllowed = false;
        this.applicationConfirmationPopupConfiguration = new PopupConfiguration();
        this.firstCampaignAffiliationPopupConfiguration = new PopupConfiguration();
        this.isCreativeLinksDisplay = false;
        this.creativeLinks = new CreativeLinks();
        this.campaignService.getCampaignDetails(this.siteService.getCurrentSiteId(), this.campaignId)
            .subscribe((campaign: Campaign) => {
                this.campaign = campaign;
                this.campaign.displayDescription = this.getDisplayDescription(
                        this.campaign.description, this.campaign.englishDescription );
                this.removeCategoryRewardWithoutName();
                this.setCurrency();
                this.isLoading = false;
                if ( campaign.affiliationStatus == affiliationStatus.approved && this.isQuickLinkAvailable ) {
                    this.isLoading = true;
                    this.creativeService.getQuickLink( this.siteService.getCurrentSiteId(), this.campaignId )
                        .subscribe(( quickLink: QuickLink ) => {
                            this.quickLink = quickLink;
                            this.quickLinkUrl = quickLink.affiliateLink;
                            this.isLoading = false;
                        }, error => {
                            this.isFailed = true;
                            this.isLoading = false;
                        });
                }
                this.showFirstCampaignMessage();
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    removeCategoryRewardWithoutName() {
        if (this.campaign.categoryRewards) {
            for (let index: number = 0; index < this.campaign.categoryRewards.length; index++) {
                if (!this.campaign.categoryRewards[index].name) {
                    this.campaign.categoryRewards.splice(index, 1);
                    index--;
                }
            }
        }
    }

    apply() {
        this.isLoading = true;
        this.isApplied = false;
        this.isFailed = false;

        let siteId = this.siteService.getCurrentSiteId();
        let selectedCampaignIds: number[] = [this.campaignId];

        this.campaignService.applyCampaignsAndGetResponseStatus( siteId, selectedCampaignIds ).subscribe(
            ( responseStatus: number ) => {
                if ( responseStatus ) {
                    if (this.isInvitationUrlPage()) {
                        this.campaignService.isAffiliated( this.campaignId, siteId ).subscribe(isAffiliated => {
                            if (isAffiliated) {
                                this.reloadPage();
                            } else {
                                this.setMessageAfterApplyCampaign(responseStatus);
                                this.ngOnInit();
                            }
                        });
                    } else {
                        this.setMessageAfterApplyCampaign(responseStatus);
                        this.ngOnInit();
                    }
                } else {
                    this.responseMessage = ResponseMessageAfterApplyCampaign.unknown;
                    this.isFailed = true;
                    this.isLoading = false;
                }
            },
            (error: Response) => {
                this.setMessageAfterApplyCampaign(error.status);
            }
        );
    }

    setMessageAfterApplyCampaign( status: number ): void {
        this.responseMessage = ResponseMessageAfterApplyCampaign[status]? ResponseMessageAfterApplyCampaign[status] : ResponseMessageAfterApplyCampaign.unknown;
        if( status == ResponseStatusCodes.ok || status == ResponseStatusCodes.accepted )
        {
            this.isFailed = false;
            this.isApplied = true;
        } else {
            this.isFailed = true;
            this.isLoading = false;
        }
    }

    showConfirmationBeforeApplying(): void {
        this.applicationConfirmationPopupConfiguration = this.campaignService.getApplicationConfirmationPopupConfiguration();
        this.isApplicationConfirmationPopupAllowed = true;
    }

    handleApplicationConfirmationPopupResult( isConfirmed: boolean ): void {
        this.isApplicationConfirmationPopupAllowed = false;
        this.endTutorial(isConfirmed);
        if ( isConfirmed ) {
            this.apply();
        }
    }

    getDisplayDescription( description: string, englishDescription: string ): string {
        return ( ( description && this.getLocalCountryCode().toLowerCase() ==
            this.localStorageService.getStringItem(
                localStorageName.locale ) ) || !englishDescription ) ?
                        description : englishDescription;
    }

    getLocalCountryCode(): string {
        return env.countryCode;
    }

    setCurrency(): void {
        this.publisherAccountService.getCurrency().subscribe(
            ( currency: string ) => {
                this.currencyCode = currency;
            }
        );
    }

    showCreativeLinks( isSelected: boolean ) {
        if ( isSelected ) {
            this.creativeLinks = new CreativeLinks();
            this.translate.get( 'Affiliate Link' ).subscribe(( translatedTitle: string ) => {
                this.creativeLinks.title = translatedTitle;
                this.creativeLinks.affiliateLink = this.quickLink.affiliateLink;
                this.creativeLinks.trackingTemplate = this.quickLink.trackingTemplate;
                this.creativeLinks.finalUrl = this.quickLink.finalUrl;
                this.creativeLinks.isGoogleAdsUrlsVisible = this.quickLink.isGoogleAdsUrlsVisible;
                this.isCreativeLinksDisplay = true;
                this.creativeLinks.isCjAffiliateCampaign = this.isCjAffiliateCampaign;
            });

        } else {
            this.showFailedAlert();
        }
    }

    showFailedAlert(){
        this.alertFailSwitch = !this.alertFailSwitch;
    }

    endTutorial(isApplied: boolean) {
        if ( isApplied && this.isTutorialActivated() ) {
            this.isFirstCampaign = true;
        }
        this.endApplyCampaignTutorial();
    }

    showFirstCampaignMessage(): void {
        if ( this.isFirstCampaign ) {
            this.firstCampaignAffiliationPopupConfiguration = new PopupConfiguration();
            this.firstCampaignAffiliationPopupConfiguration.title = "Congratulations!";
            this.firstCampaignAffiliationPopupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
            this.firstCampaignAffiliationPopupConfiguration.message = "You have been affiliated with your first campaign";
            this.firstCampaignAffiliationPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs'
            this.isfirstCampaignAffiliationPopupAllowed = true;
        }
    }

    handleFirstCampaignAffiliationPopupResult( isConfirmed: boolean ): void {
        this.isfirstCampaignAffiliationPopupAllowed = false;
        this.endApplyCampaignTutorial();
        this.router.navigate( ['/dashboard'] );
    }

    isInvitationUrlPage() {
        return this.router.url.indexOf('invitation-url') >= 0;
    }

    reloadPage() {
        location.href += '?alertAffiliatedSwitch';
        location.reload();
    }

    customize() {
        this.campaignTabService.closeTabs();
        this.campaignTabService.selectCampaign( this.campaignId, '', campaignTab.customCreatives, true, this.isCjAffiliateCampaign, this.quickLink.landingUrl, '', '' , null, true);
    }

    private closeCreativeLinks() {
        this.isCreativeLinksDisplay = false;
    }
}