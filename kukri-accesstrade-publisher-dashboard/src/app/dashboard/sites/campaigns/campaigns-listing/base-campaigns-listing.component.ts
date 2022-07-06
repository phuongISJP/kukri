import { Response } from "@angular/http";
import { ActivatedRoute, Router } from '@angular/router';
import {
    affiliationStatus,
    campaignDateFormat,
    campaignTabName
} from '../../../../shared/constants';
import {
    Campaign,
    CampaignGroup,
    PopupConfiguration,
    QuickLink,
    TextLink
} from '../../../../shared/models';
import {
    CampaignService,
    CreativeService,
    LocalStorageService,
    SiteService
} from '../../../../shared/services';
import { forkJoin } from 'rxjs';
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
    readonly noImagePath = 'assets/images/no-image.png';

    keyword: string;
    selectedCampaignCategories: string;
    selectedCampaignTypes: string;
    selectedCountries: string;

    datePipeDateFormat: string = campaignDateFormat;

    readonly maxCampaignBoxWidth = 320;
    readonly preferredCampaignBoxWidthForMobile = window.innerWidth * 0.43;
    campaignBoxWidthForMobile = this.preferredCampaignBoxWidthForMobile < this.maxCampaignBoxWidth ? this.preferredCampaignBoxWidthForMobile : undefined;
    isVisibleAffiliationLinkUrls : boolean;
    campaignId: number;
    campaignName : string;
    quickLink: QuickLink;
    textLinks: TextLink[];

    recommendedCampaignsCount : number = 0;

    constructor( protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected route: ActivatedRoute,
                 protected router: Router,
                 protected creativeService : CreativeService,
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
        this.popupConfiguration.isActionConfirmationButtonLeft = false;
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

    getAffiliationLinks( campaignId: number, campaignName :string ) {
        this.isLoading = true;
        forkJoin( [this.creativeService.getQuickLink( this.siteId, campaignId ),
        this.creativeService.listTextLinks( this.siteId, campaignId )] ).subscribe(
            data => {
                this.quickLink = data[0];
                this.textLinks = data[1];
                this.campaignId = campaignId;
                this.campaignName = campaignName;
                this.isVisibleAffiliationLinkUrls = true;
                this.isLoading = false;
            }, error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    closeAffiliationLikUrls(){
        this.isVisibleAffiliationLinkUrls = false;
    }
}