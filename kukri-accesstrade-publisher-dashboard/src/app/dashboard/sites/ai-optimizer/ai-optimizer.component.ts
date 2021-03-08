import { DecisionTreeService } from 'src/app/shared/services/common/decision-tree.service';
import { widthWordTree, maxFontSizeWordTree } from '../../../shared/constants/ai-optimizer/ai-optimizer';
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
    fromDateTime: string = "";
    toDateTime: string = "";
    isLoading: boolean;
    isFailed: boolean;
    conditions: any;
    zoneId: string;
    creativesForSelector: ItemGroup[] = [];
    dataMap: any;
    isAnalyzeClicked: boolean = false;
    kpiTypes = kpiTypes;
    WORDTREE_OPTIONS: any;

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
        this.fromDateTime = this.momentService.formatDateTime(this.momentService.getMomentStartDateOfThisMonth());
        this.toDateTime = this.momentService.getDateTimeToday();
        this.conditions = new AiOptimizerConditions( this.fromDateTime, this.toDateTime );
    }

    initDateRangePicker( fromDate: string, toDate: string ) {
        this.dateRangePicker = this.dateRangePickerService.generateDateTimeInMinuteRangePickerOptions( fromDate, toDate,  periodFrom, periodTo);
    }

    onDateRangeSelected( momentRange: any ) {
        this.fromDateTime = this.momentService.formatDateTime( momentRange.start );
        this.toDateTime = this.momentService.formatDateTime( momentRange.end );
        this.conditions.fromDate = this.fromDateTime;
        this.conditions.toDate = this.toDateTime;
        this.isAnalyzeClicked = false;
    }

    loadCampaigns() {
        this.isLoading = true;
        this.campaignService.listAffiliatedCampaignsName( this.siteService.getCurrentSiteId() ).subscribe(( campaigns: ItemGroup[] ) => {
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
        this.isAnalyzeClicked = false;
    }

    analyze() {
        this.isLoading = true;

        this.decisionTreeService.getWordTreeData( this.siteService.getCurrentSiteId(), this.conditions, this.zoneId ).subscribe(
            ( wordTreeDaTa: any[] ) => {
                this.isLoading = false;
                this.initWordTreeData();
                wordTreeDaTa.forEach( wordTreeDaTaItem => {
                    this.dataMap['WORDTREE_DATA'].push( wordTreeDaTaItem );
                } );
                this.saveConditions( localStorageName.aiOptimizer );
                this.isAnalyzeClicked = true;
            }
        )
    }

    isCampaignSelected() {
        return this.conditions.selectedCampaignId != null ;
    }

    changeType() {
        this.isAnalyzeClicked = false;
    }

    initWordTreeData() {
        this.dataMap = {};
        let WORDTREE_DATA = [['id', 'childLabel', 'parent', 'size']];
        this.WORDTREE_OPTIONS = {
            wordtree: {
                format: 'explicit '
            },
            maxFontSize: maxFontSizeWordTree,
            width: widthWordTree
        };
        this.dataMap['WORDTREE_DATA'] = WORDTREE_DATA;
        this.dataMap['WORDTREE_OPTIONS'] = this.WORDTREE_OPTIONS;
    }
}
