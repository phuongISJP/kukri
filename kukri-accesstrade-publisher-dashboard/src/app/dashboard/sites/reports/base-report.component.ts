import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Campaign, ItemGroup, Item } from '../../../shared/models';
import {
    conversionStatus,
    deviceTypes,
    fractionalDigitCountInExportedReport,
    periodExportLocalizationNames,
    tablePageSizes
} from '../../../shared/constants';
import {
    CreativeService,
    SiteService,
    CampaignService,
    GoogleChartsService,
    ReportService,
    LocalizationService,
    FileService
} from '../../../shared/services';

export class BaseReportComponent {

    // Radio buttons
    conversionStatus = conversionStatus;
    deviceTypes = deviceTypes;

    // Autocomplete inputs
    campaignsForSelector: ItemGroup[] = [];
    hasCampaignChildren: boolean = false;
    selectedCampaign: Item;
    creativesForSelector: ItemGroup[] = [];
    hasCreativeChildren: boolean = false;
    selectedCreative: Item;


    // Others
    conditions: any;
    isLoading: boolean;
    isFailed: boolean;

    constructor(
        protected creativeService: CreativeService,
        protected siteService: SiteService,
        protected campaignService: CampaignService,
        protected googleChartsService: GoogleChartsService,
        protected reportService: ReportService,
        protected localizationService: LocalizationService,
        protected fileService: FileService,
    ) {
    }

    saveConditions( localStorageName: string ) {
        localStorage.setItem( localStorageName, JSON.stringify( this.conditions ) );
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

        if ( this.conditions.selectedCreativeId && Number( this.conditions.selectedCreativeId ) != 0 ) {
            this.selectedCreative = new Item( this.conditions.selectedCreativeName, this.conditions.selectedCreativeId );
        }
    }

    loadCampaigns() {
        this.isLoading = true;

        this.campaignService.listAffiliatedCampaigns( this.siteService.getCurrentSiteId() )
            .flatMap(( campaigns: Campaign[] ) => {
                for ( let i = 0; i < campaigns.length; i++ ) {
                    this.campaignsForSelector.push( new ItemGroup( campaigns[i].name, campaigns[i].id ) );
                }

                let selectedCampaignId: number = Number( this.conditions.selectedCampaignId );
                if ( selectedCampaignId > 0 ) {
                    return this.creativeService.listCreativeSummaries( this.siteService.getCurrentSiteId(), selectedCampaignId );
                } else {
                    return Observable.of( undefined );
                }
            })
            .subscribe(( creatives: ItemGroup[] ) => {
                this.creativesForSelector = creatives;
                this.setCreativeNamesForSelector( this.creativesForSelector );
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }
    
    onCampaignChanged( selectedCampaign: Item ) {
        this.selectedCampaign = selectedCampaign;
        
        if (selectedCampaign != null) {
            this.conditions.selectedCampaignId = Number( selectedCampaign.value );
            this.conditions.selectedCampaignName = selectedCampaign.name;
        } else {
            this.conditions.selectedCampaignId = null;
            this.conditions.selectedCampaignName = null;
        }
    }
    
    loadCreatives( selectedCampaign: Item ) {
        this.onCampaignChanged( selectedCampaign );

        if ( selectedCampaign && selectedCampaign.value ) {
            this.isLoading = true;

            this.creativeService.listCreativeSummaries( this.siteService.getCurrentSiteId(), Number( this.conditions.selectedCampaignId ) ).subscribe(
                ( creatives: ItemGroup[] ) => {
                    this.creativesForSelector = creatives;
                    this.setCreativeNamesForSelector( this.creativesForSelector );
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            );
        } else {
            this.creativesForSelector = [];
            this.onCreativeChanged( null );
        }
    }

    onCreativeChanged( selectedCreative: Item ) {
        this.selectedCreative = selectedCreative;

        if ( selectedCreative && selectedCreative.value ) {
            this.conditions.selectedCreativeId = selectedCreative.value.toString();
            this.conditions.selectedCreativeName = selectedCreative.name;
        } else {
            this.conditions.selectedCreativeId = null;
            this.conditions.selectedCreativeName = null;
        }
    }
    
    private setCreativeNamesForSelector( creatives: ItemGroup[] ) {
        if ( !creatives ) {
            return;
        }
        
        for ( let i = 0; i < creatives.length; i++ ) {
            if ( !creatives[i].name || creatives[i].name.length == 0 ) {
                creatives[i].name = creatives[i].value.toString();
            }
        }
    }

    exportTableToCSV( report: any[], reportHeader: string[], periodFrom: string, periodTo: string, exportFileName: string, isNeedToBeFlatten: boolean = false, needToBeFlattenedReportPropertyName: string = "" ): void {
        let reportHeaderClone: string[] = reportHeader.slice();
        let dataArrayTableToExport: string[][] = [];
        if(isNeedToBeFlatten && needToBeFlattenedReportPropertyName){
            let flattenedData: { [index: number]: Object } = this.reportService.flattenPropertyOfReport(report, needToBeFlattenedReportPropertyName);
            dataArrayTableToExport = this.reportService.addHeadersToExportData(flattenedData, reportHeader.slice());
        }else{
            dataArrayTableToExport = this.googleChartsService.jsonArrayToDataTable( report, reportHeader.slice() )
            this.localizationService.localizeMultiple( reportHeaderClone );
            dataArrayTableToExport.unshift( reportHeaderClone );
        }
        this.reportService.roundNumericReportData( dataArrayTableToExport, fractionalDigitCountInExportedReport );

        let localizationParameters: { [key: string]: string } = {};
        localizationParameters [ periodExportLocalizationNames.periodFrom ] = periodFrom;
        localizationParameters [ periodExportLocalizationNames.periodTo ] = periodTo;

        this.localizationService.localizeWithParameters( exportFileName, localizationParameters ).subscribe(
            fileName => {
                this.fileService.downloadCSVFile( dataArrayTableToExport, fileName );
            } );
    }

}
