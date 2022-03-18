import { Component } from '@angular/core';
import { Item, ItemGroup } from 'src/app';
import {
    affiliationStatus,
    campaignDateFormat,
    campaignGroupName,
    campaignTab,
    campaignTabDescription,
    campaignTabName,
    campaignTypes
} from '../../../../shared/constants';
import {
    Campaign,
    CampaignGroup,
    PopupConfiguration,
    CampaignCount
} from '../../../../shared/models';
import { CampaignSearchBaseComponent } from "../campaign-base";
import { forkJoin } from 'rxjs/observable/forkJoin';
import {
    CampaignService,
    SiteService,
    CampaignTabService,
    LocalStorageService,
    PublisherAccountService,
    GoogleChartsService,
    CategoryService
} from '../../../../shared/services';
import { Router } from '@angular/router';

@Component( {
    selector: 'app-campaigns-listing',
    templateUrl: './campaigns-listing.component.html',
    styleUrls: ['./campaigns-listing.component.css']
} )
export class CampaignsListingComponent extends CampaignSearchBaseComponent {
    campaignTab: any = campaignTab;
    campaigns: Campaign[];
    keyword: string;
    isLoading: boolean;
    isFailed: boolean;
    isSearchingConditionExpanded: boolean;
//    fastestGrowingCampaigns: Campaign[] = [];
//    topCampaigns: Campaign[] = [];
    pausedCampaigns: Campaign[] = [];
//    affiliatedCampaigns: Campaign[] = [];
    terminatedCampaigns: Campaign[] = [];
//    featuredCampaigns: Campaign[] = [];
//    rejectedCampaigns: Campaign[] = [];
//    unaffiliatedCampaigns: Campaign[] = [];
//    appliedCampaigns: Campaign[] = [];
    campaignCount: CampaignCount;

    affiliationStatus: any = affiliationStatus;
    selectedCampaigns = {};
    categoryGroups: ItemGroup[] = [];
    countSelectedCampaign = 0;
    campaignCategories: ItemGroup[] = [];
    campaignTypes: ItemGroup[] = [];
    countries: ItemGroup[] = [];
    selectedTabName = '';
    hasMultipleCampaignGroup = true;
    recommendedCampaigns: CampaignGroup[] = [];
    campaignSingleGroups: CampaignGroup[] = [];
    selectedCampaignCategories: Item[] = [];
    selectedCampaignTypes: Item[] = [];
    selectedCountries: Item[] = [];

    campaignTabs: Item[];
    campaignTabDescription: string = '';
    datePipeDateFormat: string = campaignDateFormat;

    readonly maxCampaignBoxWidth = 320;
    readonly preferredCampaignBoxWidthForMobile = window.innerWidth * 0.4;
    campaignBoxWidthForMobile = this.preferredCampaignBoxWidthForMobile < this.maxCampaignBoxWidth ? this.preferredCampaignBoxWidthForMobile : undefined;

    readonly breakLine: string = "<br/>";
    popupConfiguration = new PopupConfiguration();
    isVisibleConfirmPopup: boolean = false;
    applyingCampaignIds: number[] = [];
    siteId: number

    constructor(
        protected campaignService: CampaignService,
        protected siteService: SiteService,
        protected googleChartsService: GoogleChartsService,
        protected campaignTabService: CampaignTabService,
        protected localStorageService: LocalStorageService,
        protected publisherAccountService: PublisherAccountService,
        protected categoryService: CategoryService,
        protected router: Router ) {
        super( campaignTabService, localStorageService, publisherAccountService );
    }

    initialize() {
        this.isLoading = true;
        this.siteId = this.siteService.getCurrentSiteId();
        this.isSearchingConditionExpanded = !this.googleChartsService.isSmartPhoneWidth();
        this.setCurrency();

        this.categoryService.getCategories().subscribe( categories => {
            this.campaignCategories = categories;
        } );

        this.campaignTypes = campaignTypes;

        this.campaignService.findCustomerCountries()
            .subscribe(( customerCountries: ItemGroup[] ) => {
                console.log(customerCountries);
                this.countries = customerCountries;
            },
            error => {
                this.isFailed = true;
            });
    }

    /*findRecommendedCampaings() {
        forkJoin( [
            this.campaignService.listFeaturedCampaigns( this.siteId ),
            this.campaignService.listFastestGrowingCampaigns( this.siteId ),
            this.campaignService.listTopCampaigns( this.siteId ),
            this.campaignService.listPausedCampaigns( this.siteId ),
            this.campaignService.listTerminatedCampaigns( this.siteId ),
            this.campaignService.listAffiliatedCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries ),
            this.campaignService.listRejectedCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries ),
            this.campaignService.listUnaffiliatedCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries ),
            this.campaignService.listAppliedCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries ),
            
            this.campaignService.countCampaignSummaries( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries ) ]
        ).subscribe(
            data => {
                this.featuredCampaigns = data[0];
                this.fastestGrowingCampaigns = data[1];
                this.topCampaigns = data[2];
                this.pausedCampaigns = [];
                this.terminatedCampaigns = [];
                this.affiliatedCampaigns = [];
                this.rejectedCampaigns = [];
                this.unaffiliatedCampaigns = [];
                this.appliedCampaigns = [];
                this.campaignCount = data[3];

                this.createCampaignTabItems();
                this.selectedTabName = campaignTabName.recommended;
                this.campaignTabDescription = campaignTabDescription.available;
                this.pausedCampaigns.map(campaign => campaign.pausedDate =  new Date( '2018-02-09' ) );
                this.initializeCampaigns();
                this.isFailed = false;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }*/

    /*findUnaffiliatedCampaigns() {
        this.isLoading = true;
        this.campaignService.listUnaffiliatedCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries )
            .subscribe(( campaigns: Campaign[] ) => {
                this.unaffiliatedCampaigns = campaigns;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    findAppliedCampaigns() {
        this.isLoading = true;
        this.campaignService.listAppliedCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries )
            .subscribe(( campaigns: Campaign[] ) => {
                this.appliedCampaigns = campaigns;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    findAffiliatedCampaigns() {
        this.isLoading = true;
        this.campaignService.listAffiliatedCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries )
            .subscribe(( campaigns: Campaign[] ) => {
                this.affiliatedCampaigns = campaigns;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    findRejectedCampaigns() {
        this.isLoading = true;
        this.campaignService.listRejectedCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries )
            .subscribe(( campaigns: Campaign[] ) => {
                this.rejectedCampaigns = campaigns;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    findPausedCampaigns() {
        this.isLoading = true;
        this.campaignService.listPausedCampaigns( this.siteId )
            .subscribe(( campaigns: Campaign[] ) => {
                this.pausedCampaigns = campaigns;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    findTerminatedCampaigns() {
        this.isLoading = true;
        this.campaignService.listTerminatedCampaigns( this.siteId )
            .subscribe(( campaigns: Campaign[] ) => {
                this.terminatedCampaigns = campaigns;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }*/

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
                || this.selectedTabName == campaignTabName.rejected;
    }

    changeTab( tabName: string ) {
        this.isLoading = true;
        this.selectedTabName = tabName;
//        if ( this.selectedTabName == campaignTabName.recommended ) {
//            this.hasMultipleCampaignGroup = true;
//            this.campaignTabDescription = campaignTabDescription.available;
//        } else {
//            this.hasMultipleCampaignGroup = false;
//            var selectedGroup = this.campaignSingleGroups.find( campaignGroup => campaignGroup.name == tabName );
//            this.campaigns = selectedGroup.campaigns;
//            this.campaignTabDescription = selectedGroup.description;
//        }
        const tabPath = tabName.toLowerCase();
        this.router.navigate( [`/dashboard/sites/campaigns/${tabPath}`] );
        this.countSelectedCampaign = 0;
        this.selectedCampaigns = {};
    }

    createCampaignTabItems() {
        this.campaignTabs = [
            new Item( campaignTabName.recommended, this.campaignCount.featuredCampaignCount + this.campaignCount.fastestGrowingCampaignCount + this.campaignCount.topCampaignCount ),
            new Item( campaignTabName.available, this.campaignCount.unaffiliatedCampaignCount ),
            new Item( campaignTabName.applied, this.campaignCount.appliedCampaignCount ),
            new Item( campaignTabName.affiliated, this.campaignCount.affiliatedCampaignCount ),
            new Item( campaignTabName.rejected, this.campaignCount.rejectedCampaignCount ),
            new Item( campaignTabName.paused, this.campaignCount.pausedCampaignCount ),
            new Item( campaignTabName.terminated, this.campaignCount.terminatedCampaignCount )
        ]
    }

    /*initializeCampaigns() {
        this.recommendedCampaigns = [
            new CampaignGroup( campaignGroupName.featureCampaign, this.featuredCampaigns ),
            new CampaignGroup( campaignGroupName.fastestCampaign, this.fastestGrowingCampaigns ),
            new CampaignGroup( campaignGroupName.TopCampaign, this.topCampaigns )
        ];
        this.campaignSingleGroups = [
            new CampaignGroup( campaignTabName.available, this.unaffiliatedCampaigns, campaignTabDescription.available ),
            new CampaignGroup( campaignTabName.applied, this.appliedCampaigns, campaignTabDescription.applied ),
            new CampaignGroup( campaignTabName.affiliated, this.affiliatedCampaigns, campaignTabDescription.affiliated ),
            new CampaignGroup( campaignTabName.rejected, this.rejectedCampaigns, campaignTabDescription.rejected ),
            new CampaignGroup( campaignTabName.paused, this.pausedCampaigns, campaignTabDescription.paused ),
            new CampaignGroup( campaignTabName.terminated, this.terminatedCampaigns, campaignTabDescription.terminated )
        ];
    }*/

    /*createTestCampaignsBy( total: number ): Campaign[] {
        var testDataCampaigns = [];
        for ( var i = 0; i < total; i++ ) {
            let testCampaign: Campaign = new Campaign( Math.random(), 'GSC Asset: Asakan Place Srinakrin BTS Grammy Award' );
            testCampaign.imageUrl = 'https://s3-ap-southeast-1.amazonaws.com/images.accesstrade.co.id/443cb001c138b2561a0d90720d6ce111/logo_20190906083528.png';
            testCampaign.categories = [new Item( 'Travel & Leisure', 1 )];
            testCampaign.affiliatedDate = new Date( '2018-01-01' );
            testCampaign.appliedDate = new Date( '2018-02-09' );
            testCampaign.rejectedDate = new Date( '2018-06-06' );
            testCampaign.affiliationStatus = affiliationStatus.unaffiliated;
            testDataCampaigns.push( testCampaign )
        }
        return testDataCampaigns;
    }*/

    onCampaignCategoryChanged( selectedCampaignCategories: ItemGroup[] ) {
        this.selectedCampaignCategories = selectedCampaignCategories;
    }

    onCampaignTypeChanged( selectedCampaignTypes: ItemGroup[] ) {
        this.selectedCampaignTypes = selectedCampaignTypes;
    }

    onCountryChanged( selectedCountries: ItemGroup[] ) {
        this.selectedCountries = selectedCountries;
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
        this.popupConfiguration.messageWithInnerHtml = `I have read and accepted all ${this.breakLine}`
            + `promoting conditions of the selected ${this.breakLine}`
            + `campaigns. ${this.breakLine}`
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
            },
            ( error: Response ) => {
                this.isVisibleConfirmPopup = false;
            }
        );
    }

    search() {
    }
}
