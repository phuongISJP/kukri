import { decisionTreeOptions, sizeWithHeader, sizeWithOneNode } from './../../../shared/constants/ai-optimizer/ai-optimizer';
import { DecisionTreeService } from 'src/app/shared/services/common/decision-tree.service';
import { kpiTypes, periodFrom, periodTo } from '../../../shared/constants/ai-optimizer/ai-optimizer';
import { AiOptimizerConditions } from '../../../shared/models/ai-optimizer/ai-optimizer.model';
import { Component, OnInit } from '@angular/core';
import { hasCampaignChildren, localStorageName } from 'src/app/shared/constants';
import { Item, ItemGroup } from 'src/app/shared/models/common';
import { CampaignService, DateRangePickerService, MomentService, SiteService } from 'src/app/shared/services';

@Component( {
    selector: 'app-ai-optimizer',
    templateUrl: './ai-optimizer.component.html'
} )
export class AiOptimizerComponent implements OnInit {

    campaignsForSelector: Item[] = [];
    selectedCampaign: Item = null;
    hasCampaignChildren: boolean = hasCampaignChildren;
    dateRangePicker: any;
    fromDate: string = "";
    toDate: string = "";
    isLoading: boolean;
    isFailed: boolean;
    conditions: any;
    zoneId: string;
    creativesForSelector: ItemGroup[] = [];
    decisionTreeData: any[];
    isDecisionTreeDisplayed: boolean = false;
    kpiTypes = kpiTypes;
    decisionTreeOptions = decisionTreeOptions;
    sizeWithHeader = sizeWithHeader;
    sizeWithOneNode = sizeWithOneNode;
    
    constructor(
        private siteService: SiteService,
        private campaignService: CampaignService,
        private dateRangePickerService: DateRangePickerService,
        private momentService: MomentService,
        private decisionTreeService: DecisionTreeService
    ) {

    }

    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.aiOptimizer );
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.loadCampaigns();
    }

    initConditions() {
        this.fromDate = this.momentService.formatDate( this.momentService.getMomentStartDateOfThisMonth() );
        this.toDate = this.momentService.formatDate( this.momentService.getMomentDateDaysBefore( 1 ) );
        this.conditions = new AiOptimizerConditions( this.fromDate, this.toDate );
    }

    initDateRangePicker( fromDate: string, toDate: string ) {
        this.dateRangePicker = this.dateRangePickerService.generateDateRangePickerAiOptimizerOptions( fromDate, toDate, periodFrom, periodTo );
    }

    onDateRangeSelected( momentRange: any ) {
        this.fromDate = this.momentService.formatDate( momentRange.start );
        this.toDate = this.momentService.formatDate( momentRange.end );
        this.conditions.fromDate = this.fromDate;
        this.conditions.toDate = this.toDate;
        this.isDecisionTreeDisplayed = false;
    }

    loadCampaigns() {
        this.isLoading = true;
        this.campaignService.listRunningAffiliatedCampaignsName( this.siteService.getCurrentSiteId() ).subscribe(( campaigns: ItemGroup[] ) => {
            this.campaignsForSelector = campaigns;
            this.isLoading = false;
        },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            } );
    }

    loadConditions( localStorageName: string ) {
        let conditions: any = JSON.parse( localStorage.getItem( localStorageName ) );
        if ( !conditions ) {
            return;
        }

        this.conditions = conditions;

        if ( this.conditions.selectedCampaignId && Number( this.conditions.selectedCampaignId ) != 0 ) {
            this.selectedCampaign = new Item( this.conditions.selectedCampaignName, this.conditions.selectedCampaignId );
        }
    }

    saveConditions( localStorageName: string ) {
        localStorage.setItem( localStorageName, JSON.stringify( this.conditions ) );
    }

    onCampaignChanged( selectedCampaign: Item ) {
        this.selectedCampaign = selectedCampaign;
        if ( selectedCampaign != null ) {
            this.conditions.selectedCampaignId = Number( selectedCampaign.value );
            this.conditions.selectedCampaignName = selectedCampaign.name;
        } else {
            this.conditions.selectedCampaignId = null;
            this.conditions.selectedCampaignName = null;
        }
        this.isDecisionTreeDisplayed = false;
    }

    analyze() {
        this.isLoading = true;
        this.isDecisionTreeDisplayed = false;

        this.decisionTreeService.get( this.siteService.getCurrentSiteId(), this.conditions, this.zoneId ).subscribe(
            ( decisionTreeData: any[] ) => {
                this.isLoading = false;
                this.initializeDecisionTreeData();
                this.decisionTreeData = this.decisionTreeData.concat( decisionTreeData );
                this.saveConditions( localStorageName.aiOptimizer );
                this.isDecisionTreeDisplayed = true;
            }
        )
    }

    isCampaignSelected() {
        return this.conditions.selectedCampaignId != null;
    }

    changeType() {
        this.isDecisionTreeDisplayed = false;
    }

    initializeDecisionTreeData() {
        let decisionTreeHeader = [['id', 'childLabel', 'parent', 'size']];
        this.decisionTreeData = decisionTreeHeader;
    }
}
