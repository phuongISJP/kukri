import { kpiTypes, periodFrom, periodTo } from './../../shared/constants/ai-optimizer/ai-optimizer-conditions';
import { AiOptimizerConditions } from './../../shared/models/ai-optimizer/ai-optimizer.model';
import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { hasCampaignChildren, localStorageName } from 'src/app/shared/constants';
import { Item, ItemGroup } from 'src/app/shared/models/common';
import { CampaignService, DateRangePickerService, MomentService, SiteService } from 'src/app/shared/services';

@Component( {
    selector: 'app-ai-optimizer',
    templateUrl: './ai-optimizer.component.html',
    styleUrls: ['./ai-optimizer.component.css']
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
    windowWidth: number = window.innerWidth;
    fontSize: number = (this.windowWidth - 200) / 40 > 0 ? (this.windowWidth - 200) / 40 : 0.5;
    WORDTREE_OPTIONS: any;

    constructor(
        private siteService: SiteService,
        private campaignService: CampaignService,
        private dateRangePickerService: DateRangePickerService,
        private momentService: MomentService,
    ) {
        this.dataMap = {};
        let loadData = function( _data ) {
            return new Promise( function( resolve, reject ) {
                resolve( _data );
            } );
        }
        let WORDTREE_DATA = [ ['Phrases'],
        ['Traffic target_age=20-30 hour=20 (CVR=5%)'],
        ['Traffic target_age=20-30 utm_source=facebook hour=16 (CVR=0.5%)'],
        ['Traffic target_age=20-30 utm_source=facebook_ad hour=17 (CVR=0.6%)'],
        ['Traffic target_age=20-30 utm_source=facebook_ad hour=18 (CVR=0.7%)'],
        ['Traffic target_age=20-30 utm_source=adwords_ad hour=16 (CVR=0.8%)'],
        ['Traffic target_age=20-30 utm_source=adwords_ad hour=18 (CVR=1.5%)'],
        ['Traffic target_age=30-40 (CVR=2%)'],
        ['Traffic target_age=40-50 (CVR=1%)'],
      ];
        this.WORDTREE_OPTIONS = {
            wordtree: {
                format: 'implicit ',
                word: 'Traffic'
            },
            width: this.windowWidth,
            maxFontSize: this.fontSize
        };
        this.dataMap['WORDTREE_DATA'] = loadData( WORDTREE_DATA );
        this.dataMap['WORDTREE_OPTIONS'] = this.WORDTREE_OPTIONS;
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
    }

    loadCampaigns() {
        this.isLoading = true;
        this.campaignService.listAffiliatedCampaignsName( this.siteService.getCurrentSiteId() ).flatMap(
            ( campaigns: ItemGroup[] ) => {
                this.campaignsForSelector = campaigns;
                let selectedCampaignId: number = Number( this.conditions.selectedCampaignId );
                if ( selectedCampaignId > 0 ) {
                    return Observable.of( selectedCampaignId );
                } else {
                    return Observable.of( undefined );
                }
            } )
            .subscribe(( ) => {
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
        this.saveConditions( localStorageName.aiOptimizer );
        this.isAnalyzeClicked = true;
    }

    isCampaignSelected() {
        return this.conditions.selectedCampaignId != null;
    }

    resize() {
        this.windowWidth = document.getElementById("wordTree").offsetWidth;
        this.fontSize = (this.windowWidth - 240) / 40 > 0 ? (this.windowWidth - 240) / 40 : 0.5;
        this.WORDTREE_OPTIONS.maxFontSize = this.fontSize;
        this.WORDTREE_OPTIONS.width = null;
        this.WORDTREE_OPTIONS.heigh = null;
    }
}
