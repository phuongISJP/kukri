import { Component } from '@angular/core';
import { Response } from "@angular/http";
import { ActivatedRoute, Router } from '@angular/router';
import { ItemGroup } from 'src/app';
import {
    Campaign,
    PopupConfiguration,
    QuickLink,
    ShowCreative
} from '../../../../shared/models';
import { affiliationStatus } from '../../../../shared/constants';
import {
    CampaignService,
    CreativeService,
    LocalStorageService,
    SiteService
} from '../../../../shared/services';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { TutorialContainingPageBaseComponent } from "../../../tutorial-containing-page-base/tutorial-containing-page-base.component";

@Component({
  selector: 'app-campaigns-details',
  templateUrl: './campaigns-details.component.html',
  styleUrls: ['./campaigns-details.component.css']
})
export class CampaignsDetailsComponent extends TutorialContainingPageBaseComponent {

    isLoading: boolean = false;
    isFailed: boolean = false;

    noImagePath = 'assets/images/no-image.png';
    selectedTab: number = 0;
    affiliationStatuses: any = affiliationStatus;
    datePipeDateFormat: string = 'MMM DD, YYYY';

    campaign: Campaign;
    quickLink: QuickLink;
    quickLinkUrl: string;


    originTab: string = '';
    campaignId: number;

    isQuickLinkAvailable: boolean;

    applyingCampaignIds: number[] = [];
    alertCopiedLink: boolean;
    popupConfiguration = new PopupConfiguration();
    isVisibleConfirmPopup: boolean = false;

    similarCategory: string;
    similarCategoryValue;
    campaigns: Campaign[] = [];
    similarCategoryCampaigns: Campaign[] = [];

    creative: ShowCreative;
    isCreativeVisible: boolean;

    constructor( protected route: ActivatedRoute,
                 protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected creativeService: CreativeService,
                 protected ngNavigatorShareService: NgNavigatorShareService,
                 protected router: Router,
                 protected localStorageService: LocalStorageService ) {
        super( localStorageService );
    }

    ngOnInit() {
        this.isLoading = true;
        this.route.params.subscribe( params => {
            this.campaignId = params['id'];
            let originListTab = params['originListTab'];
            this.originTab = originListTab ? originListTab : 'Recommended';
            if ( this.campaignId ) {
                this.campaignService.getCampaignDetails( this.siteService.getCurrentSiteId(), this.campaignId )
                    .subscribe(( campaign: Campaign ) => {
                        this.campaign = campaign;
                        this.isLoading = false;
                        this.findSimilarCategoryCampaigns(campaign.categories);
                        if ( campaign.affiliationStatus == affiliationStatus.approved ) {
                            this.isLoading = true;
                            this.creativeService.listCreativeAvailabilities( this.siteService.getCurrentSiteId(), this.campaign.id )
                                .subscribe(( campaign: Campaign ) => {
                                    this.isQuickLinkAvailable = campaign.quickLinkAvailable;
                                    if ( this.isQuickLinkAvailable ) {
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
                                    else{
                                        this.isLoading = false;
                                    }
                                });
                        }
         
                    }, error => {
                        this.isFailed = true;
                        this.isLoading = false;
                    });
            }
        });
    }

    onCopyLink( isCopied: boolean ) {
        if ( isCopied ) {
            this.alertCopiedLink = !this.alertCopiedLink;
        }
    }

    share( affiliateLink: string ) {
        this.ngNavigatorShareService.share( {
            title: '',
            url: affiliateLink,
            files: []
        }).then(() => {
            return;
        }).catch(( error ) => {
            console.log( 'Error occurs while sharing in: ' + error );
        });

    }

    confirmApplication( campaignId: number ) {
        if ( this.applyingCampaignIds.indexOf( campaignId ) === -1 ) {
            this.applyingCampaignIds.push( campaignId );
        }
        this.setPopupConfiguration();
    }

    setPopupConfiguration() {
        this.popupConfiguration.title = "Confirmation";
        this.popupConfiguration.actionCancellationButtonName = 'No';
        this.popupConfiguration.actionConfirmationButtonName = 'Yes, I accept';
        this.popupConfiguration.isActionConfirmationButtonLeft = false;
        this.popupConfiguration.message = "Do you accept all terms and conditions for the promotion of selected campaigns?";
        this.isVisibleConfirmPopup = true;
    }

    confirmPopup( isConfirmedApplication: boolean ) {
        this.isVisibleConfirmPopup = false;
        /*if ( isConfirmedApplication ) {
            this.applyCampaigns();
        } else {
            this.applyingCampaignIds = [];
            this.isVisibleConfirmPopup = false;
        }*/
    }

    applyCampaigns() {
        this.isVisibleConfirmPopup = false;
        this.isLoading = true;
        this.campaignService.applyCampaignsAndGetResponseStatus( this.siteService.getCurrentSiteId(), this.applyingCampaignIds ).subscribe(
            ( responseStatus: number ) => {
                this.isLoading = false;
                this.ngOnInit();
            },
            ( error: Response ) => {
                this.isLoading = false;
                this.isFailed = true;
            }
        );
    }

    findSimilarCategoryCampaigns( categories: ItemGroup[] ) {
        if ( categories && categories.length > 0 ) {
            this.isLoading = true;
            this.similarCategory = categories[0].name;
            this.similarCategoryValue = categories[0].value.toString();
            this.campaignService.listUnaffiliatedCampaigns( this.siteService.getCurrentSiteId(), '', this.similarCategoryValue, '', '' )
                .subscribe( campaigns => {
                    this.campaigns = campaigns.content;
                    this.campaigns = this.campaigns.filter( campiagn => campiagn.id != this.campaign.id );
                    this.createSimilarCategoryCampaignsBy( this.campaigns );
                    this.isFailed = false;
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                });
        }
    }

    createSimilarCategoryCampaignsBy( campaigns: Campaign[] ) {
        this.similarCategoryCampaigns = campaigns.sort(() => Math.random() - 0.5 ).slice( 0, 5 );
    }

    showDetails( creative: ShowCreative ) {
        this.isCreativeVisible = true;
        this.creative = creative;
    }

    hideCreativeDetails( selectedTabIndex: number ) {
        this.selectedTab = selectedTabIndex;
        this.isCreativeVisible = false;
    }
}
