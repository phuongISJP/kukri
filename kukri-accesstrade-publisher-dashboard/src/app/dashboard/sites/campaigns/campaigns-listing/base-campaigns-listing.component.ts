import { Response } from "@angular/http";
import { ActivatedRoute, Router } from '@angular/router';
import {
    affiliationStatus,
    campaignDateFormat,
    campaignTabName
} from '../../../../shared/constants';
import { Campaign, CampaignGroup, PopupConfiguration } from '../../../../shared/models';
import {
    CampaignService,
    LocalStorageService,
    SiteService
} from '../../../../shared/services';
import { TutorialContainingPageBaseComponent } from "../../../tutorial-containing-page-base/tutorial-containing-page-base.component";

export class BaseCampaignsListingComponent extends TutorialContainingPageBaseComponent {

    isLoading: boolean;
    isFailed: boolean;

    affiliationStatus: any = affiliationStatus;
    selectedCampaigns = {};
    countSelectedCampaign = 0;
    siteId: number;
    selectedTabName = '';
    hasMultipleCampaignGroup = true;
    campaignTabDescription: string = '';
    recommendedCampaigns: CampaignGroup[] = [];
    campaigns: Campaign[] = [];
    applyingCampaignIds: number[] = [];
    popupConfiguration = new PopupConfiguration();
    isVisibleConfirmPopup: boolean = false;
    readonly breakLine: string = "<br/>";

    keyword: string;
    selectedCampaignCategories: string;
    selectedCampaignTypes: string;
    selectedCountries: string;

    datePipeDateFormat: string = campaignDateFormat;

    readonly maxCampaignBoxWidth = 320;
    readonly preferredCampaignBoxWidthForMobile = window.innerWidth * 0.4;
    campaignBoxWidthForMobile = this.preferredCampaignBoxWidthForMobile < this.maxCampaignBoxWidth ? this.preferredCampaignBoxWidthForMobile : undefined;

    constructor( protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected route: ActivatedRoute,
                 protected router: Router,
                 protected localStorageService: LocalStorageService ) {
        super( localStorageService );
    }

    ngOnInit() { 
        this.siteId = this.siteService.getCurrentSiteId();
        this.route.queryParams.subscribe( params => {
            this.keyword = params['keyword'];
            this.selectedCampaignCategories = params['categories'];
            this.selectedCampaignTypes = params['campaignTypes'];
            this.selectedCountries = params['customerCountries'];
            this.selectedCampaigns = {};
            this.countSelectedCampaign = 0;
            this.loadCampaigns();
        });
    };

    loadCampaigns() { }

    countSelectedCheckBox( campaign: Campaign ) {
        if ( this.displayCheckbox( campaign.affiliationStatus ) ) {
            this.selectedCampaigns[campaign.id] = !this.selectedCampaigns[campaign.id];
            this.countSelectedCampaign = Object.keys( this.selectedCampaigns ).filter( key => this.selectedCampaigns[key] ).length;
        }
    }

    displayCheckbox( affiliationStatus: string ) {
        return affiliationStatus == this.affiliationStatus.unaffiliated 
                || affiliationStatus == this.affiliationStatus.rejected
                || this.selectedTabName == campaignTabName.available
                || this.selectedTabName == campaignTabName.rejected
    }

    confirmApplications() {
        this.applyingCampaignIds =
            Object.keys( this.selectedCampaigns ).filter( key => this.selectedCampaigns[key] )
                .map( campaignId =>
                    Number( campaignId ) 
                );
        this.setPopupConfiguration();
    }

    confirmApplication( campaignId: number ) {
        if ( this.applyingCampaignIds.indexOf(campaignId) === -1 ) {
            this.applyingCampaignIds.push( campaignId );
        }
        this.setPopupConfiguration();
    }

    setPopupConfiguration() {
        this.popupConfiguration.title = "Confirmation";
        this.popupConfiguration.actionCancellationButtonName = 'No';
        this.popupConfiguration.actionConfirmationButtonName = 'Yes';
        this.popupConfiguration.isActionConfirmationButtonLeft = true;
        this.popupConfiguration.message = "I have read and accepted all promoting conditions of the selected campaigns";
        this.isVisibleConfirmPopup = true;
    }

    confirmPopup( isConfirmedApplication: boolean ) {
        if ( isConfirmedApplication ) {
            this.applyCampaigns();
        } else {
            this.applyingCampaignIds = [];
            this.isVisibleConfirmPopup = false;
        }
    }

    applyCampaigns() {
        this.campaignService.applyCampaignsAndGetResponseStatus( this.siteId, this.applyingCampaignIds ).subscribe(
            ( responseStatus: number ) => {
                this.isVisibleConfirmPopup = false;
                this.ngOnInit();
                this.selectedCampaigns = {};
                this.countSelectedCampaign = 0;
                this.router.navigate( [], {
                    queryParams: {
                        keyword: this.keyword,
                        categories: this.selectedCampaignCategories,
                        campaignTypes: this.selectedCampaignTypes,
                        customerCountries: this.selectedCountries,
                        dataReload: new Date().getTime()
                    }, replaceUrl: true
                });
            },
            ( error: Response ) => {
                this.isVisibleConfirmPopup = false;
            }
        );
    }

    isForTutorial( groupName: string, first: boolean ) {
        return false;
    }

    navigateTo( target ) {
        this.router.navigate( target );
    }
}