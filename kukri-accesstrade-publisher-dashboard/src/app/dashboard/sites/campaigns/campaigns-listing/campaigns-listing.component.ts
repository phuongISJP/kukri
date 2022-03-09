import { Component } from '@angular/core';
import { Item, ItemGroup } from 'src/app';
import { campaignTabName, campaignDateFormat, campaignGroupName, campaignTab, campaignTabDescription, affiliationStatus, onboardingStatus } from '../../../../shared/constants';
import { Campaign, CampaignGroup } from '../../../../shared/models';
import { CampaignSearchBaseComponent } from "../campaign-base";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { ActivatedRoute } from '@angular/router';
import {
    CampaignService,
    SiteService,
    CampaignTabService,
    LocalStorageService,
    PublisherAccountService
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
    tab: string;

    fastestGrowingCampaigns: Campaign[];
    topCampaigns: Campaign[];
    pausedCampaigns: Campaign[];
    affiliatedCampaigns: Campaign[];
    terminatedCampaigns: Campaign[];
    featuredCampaigns: Campaign[];
    rejectedCampaigns: Campaign[];
    unaffiliatedCampaigns: Campaign[];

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
    readonly smartPhoneWidth = 767;
    
    constructor(
        private router: Router,
        private campaignService: CampaignService,
        private siteService: SiteService,
        protected campaignTabService: CampaignTabService,
        protected localStorageService: LocalStorageService,
        protected publisherAccountService: PublisherAccountService,
        protected route: ActivatedRoute) {
        super( campaignTabService, localStorageService, publisherAccountService );
    }

    ngOnInit() {
        this.isLoading = true;
        const siteId = this.siteService.getCurrentSiteId();
        this.setCurrency();
        forkJoin( [
            this.campaignService.listFastestGrowingCampaigns( siteId ),
            this.campaignService.listTopCampaigns( siteId ),
            this.campaignService.listPausedCampaigns( siteId ),
            this.campaignService.listTerminatedCampaigns( siteId ),
            this.campaignService.listFeaturedCampaigns( siteId ),
            this.campaignService.listAffiliatedCampaigns( siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries ),
            this.campaignService.listRejectedCampaigns( siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries ),
            this.campaignService.listUnaffiliatedCampaigns( siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries )]
        ).subscribe(
            data => {
                this.fastestGrowingCampaigns = data[0];
                this.topCampaigns = data[1];
                this.pausedCampaigns = data[2];
                this.terminatedCampaigns = data[3];
                this.featuredCampaigns = data[4];
                this.affiliatedCampaigns = data[5];
                this.rejectedCampaigns = data[6];
                this.unaffiliatedCampaigns = data[7].content;

                let item1 = new ItemGroup('E-COMMERCE', 'E-COMMERCE');
                item1.items = [new Item('Beauty&Health', 'Beauty&Health'),
                new Item('Books/Media', 'Books/Media'),
                new Item('Clothing/Apparel', 'Clothing/Apparel'),
                new Item('Computer & Electronics', 'Computer & Electronics')];
                this.campaignCategories = [item1, new ItemGroup('FINANCIAL SERVICES', 'FINANCIAL SERVICES'),
                new ItemGroup('EDUCATION', 'EDUCATION'),
                new ItemGroup('ENTERTAINMENT', 'ENTERTAINMENT')];
                this.campaignTypes = [new ItemGroup('CPA', 'CPA'), new ItemGroup('CPC', 'CPC'),
                    new ItemGroup('CPL', 'CPL'), new ItemGroup('CPS', 'CPS')];
                this.countries = [new ItemGroup('Indonesia', 'Indonesia'), new ItemGroup('Thailand', 'Thailand'), new ItemGroup('Vietnam', 'Vietnam')];
                this.createCampaignTabItems();
                this.selectedTabName = campaignTabName.recommended;
                this.campaignTabDescription = campaignTabDescription.available;
                this.pausedCampaigns.map(campaign => campaign.pausedDate =  new Date( '2018-02-09' ) );
                this.initializeCampaigns();
                this.updateTab();
                this.isFailed = false;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    updateTab() {
        this.route.params.subscribe( params => {
            this.tab = params['tab'];
            if ( this.tab ) {
                if ( this.tab === campaignTabName.available ) {
                    this.changeTab( campaignTabName.available );
                }
            }
        });
    }

    countSelectedCheckBox( index: number ) {
        if ( this.displayCheckbox() ) {
            this.selectedCampaigns[index] = !this.selectedCampaigns[index];
            this.countSelectedCampaign = Object.keys( this.selectedCampaigns ).filter( key => this.selectedCampaigns[key] ).length;
        }
    }

    redirectToCampaignDetails( campaignId: number ) {
        const port: string = window.location.port;
        const url = document.location.protocol + '//' + window.location.hostname + ( port ? ':' + port : '' ) + '#/dashboard/sites/campaigns/details/' + campaignId;
        if ( this.isSmartPhoneWidth() ) {
            this.router.navigate( ['/dashboard/sites/campaigns/details/', campaignId] )
        }
        else {
            window.open( url );
        }
    }

    displayCheckbox() {
        return [campaignTabName.recommended, campaignTabName.available, campaignTabName.rejected].includes( this.selectedTabName );
    }

    changeTab( tabName: string ) {
        this.isLoading = true;
        this.selectedTabName = tabName;
        if ( this.selectedTabName == campaignTabName.recommended ) {
            this.hasMultipleCampaignGroup = true;
            this.campaignTabDescription = campaignTabDescription.available;
        } else {
            this.hasMultipleCampaignGroup = false;
            var selectedGroup = this.campaignSingleGroups.find( campaignGroup => campaignGroup.name == tabName );
            this.campaigns = selectedGroup.campaigns;
            this.campaignTabDescription = selectedGroup.description;
        }
        this.countSelectedCampaign = 0;
        this.selectedCampaigns = {};
    }

    createCampaignTabItems() {
        this.campaignTabs = [
            new Item( campaignTabName.recommended, 15 ),
            new Item( campaignTabName.available, 149 ),
            new Item( campaignTabName.applied, 27 ),
            new Item( campaignTabName.affiliated, 14 ),
            new Item( campaignTabName.rejected, this.rejectedCampaigns.length ),
            new Item( campaignTabName.paused, 1 ),
            new Item( campaignTabName.terminated, this.terminatedCampaigns.length )
        ]
    }

    initializeCampaigns() {
        this.hasMultipleCampaignGroup = true;
        this.recommendedCampaigns = [
            new CampaignGroup( campaignGroupName.featureCampaign, this.featuredCampaigns ),
            new CampaignGroup( campaignGroupName.fastestCampaign, this.fastestGrowingCampaigns ),
            new CampaignGroup( campaignGroupName.TopCampaign, this.topCampaigns )
        ];
        this.campaignSingleGroups = [
            new CampaignGroup( campaignTabName.available, this.unaffiliatedCampaigns, campaignTabDescription.available ),
            new CampaignGroup( campaignTabName.applied, this.createTestCampaignsBy( 8 ), campaignTabDescription.applied ),
            new CampaignGroup( campaignTabName.affiliated, this.affiliatedCampaigns, campaignTabDescription.affiliated ),
            new CampaignGroup( campaignTabName.rejected, this.rejectedCampaigns, campaignTabDescription.rejected ),
            new CampaignGroup( campaignTabName.paused, this.pausedCampaigns, campaignTabDescription.paused ),
            new CampaignGroup( campaignTabName.terminated, this.terminatedCampaigns, campaignTabDescription.terminated )
        ];
    }

    createTestCampaignsBy( total: number ): Campaign[] {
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
    }

    onCampaignCategoryChanged( selectedCampaignCategories: ItemGroup[] ) {
        this.selectedCampaignCategories = selectedCampaignCategories;
    }

    onCampaignTypeChanged( selectedCampaignTypes: ItemGroup[] ) {
        this.selectedCampaignTypes = selectedCampaignTypes;
    }

    onCountryChanged( selectedCountries: ItemGroup[] ) {
        this.selectedCountries = selectedCountries;
    }

    search() {
    }

    isSmartPhoneWidth(): boolean {
        return window.innerWidth <= this.smartPhoneWidth;
    }

}
