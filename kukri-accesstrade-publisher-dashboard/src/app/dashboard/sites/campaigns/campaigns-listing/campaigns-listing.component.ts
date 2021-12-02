import { UnescapePipe } from '../../../../shared/pipes/common/unescape.pipe';
import { LocalizationService } from '../../../../shared/services/common/localization.service';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { Component, HostListener, OnInit } from '@angular/core';
import { Item, ItemGroup, localStorageName } from 'src/app';
import { campaignTabName, rewardType, campaignGroupName} from '../../../../shared/constants';
import { Campaign, Reward, CampaignGroup } from '../../../../shared/models';
import { CampaignSearchBaseComponent } from "../campaign-base";
import {
    CampaignService,
    CampaignTabService,
    SiteService,
    LocalStorageService,
    PublisherAccountService
} from '../../../../shared/services';

const maxNumberOfDocuments = 500;
const startIndexInit = 1;

@Component( {
    selector: 'app-campaigns-listing',
    templateUrl: './campaigns-listing.component.html',
    styleUrls: ['./campaigns-listing.component.css']
} )
export class CampaignsListingComponent extends CampaignSearchBaseComponent{
    keyword: string;
    isLoading: boolean;
    isFailed: boolean;


    selectedCampaigns = {};
    categoryGroups: ItemGroup[] = [];
    countSelectedCampaign = 0;
    selectedCategories: ItemGroup[] = [];
    selectedTabName='';
    hasMultipleCampaignGroup;
    recommendedCampaigns: CampaignGroup[]= [];


    campaignTabs: Item[];

    constructor( private campaignService: CampaignService,
        protected campaignTabService: CampaignTabService, 
        protected localStorageService: LocalStorageService,
        protected publisherAccountService: PublisherAccountService ) {
    super( campaignTabService , localStorageService, publisherAccountService);
}

    ngOnInit() {
        this.createCampaignTabItems();
        this.selectedTabName = campaignTabName.recommended;
        this.initializeCampaigns();
    }

    countSelectedCheckBox( i: number ) {
        this.selectedCampaigns[i] = !this.selectedCampaigns[i];
        this.countSelectedCampaign = Object.keys(this.selectedCampaigns).filter(key => this.selectedCampaigns[key]).length;
    }

    changeTab( tabName: string ) {
        console.log(tabName);
        this.isLoading = true;
        this.selectedTabName = tabName;
        if( this.selectedTabName == campaignTabName.recommended){
            this.hasMultipleCampaignGroup=true;
        }else{
            this.hasMultipleCampaignGroup=false;
        }
    }

    createCampaignTabItems() {
        this.campaignTabs = [new Item( campaignTabName.recommended, 15 ),
        new Item( campaignTabName.available, 149 ),
        new Item( campaignTabName.applied, 27 ),
        new Item( campaignTabName.affiliated, 14 ),
        new Item( campaignTabName.rejected, 6 ),
        new Item( campaignTabName.paused, 1 ),
        new Item( campaignTabName.terminated, 5 )
        ]
    }

    createCampaignsBy( totalCampaign: number ): Campaign[] {
        let campaigns: Campaign[];
        const campaign: Campaign = new Campaign( 1, 'GSC Asset: Asakan Place Srinakrin BTS Grammy Award' );
        campaign.imageUrl = "https://s3-ap-southeast-1.amazonaws.com/images.accesstrade.co.id/443cb001c138b2561a0d90720d6ce111/logo_20190906083528.png";
        campaign.categories = [new Item( "Travel & Leisure", 1 )];
        campaign.defaultRewards = [new Reward( 'id', 'name', 10, null, rewardType.cpaSales, null, null, true )];
        for ( let i = 1; i < totalCampaign; i++ ) {
            campaigns.push( campaign );
        }
        return campaigns;
    }

    initializeCampaigns(){
        this.hasMultipleCampaignGroup=true;
        this.recommendedCampaigns= [
            new CampaignGroup(campaignGroupName.featureCampaign, this.createCampaignsBy(4)),
            new CampaignGroup(campaignGroupName.fastestCampaign, this.createCampaignsBy(3)),
            new CampaignGroup(campaignGroupName.TopCampaign, this.createCampaignsBy(6)),
        ];

    }
}
