import { Component } from '@angular/core';
import { CAMPAIGNS } from '../../../../shared/mocks/campaigns';
import { CATEGORIES } from '../../../../shared/mocks/categories';
import { conversionReportColumnName, conversionReportColumnType,  dailyReportDefaultFromDateDaysBeforeToday, periodBase, conversionStatus, googleChartsTable } from '../../../../shared/constants';
import { ReportService, CampaignService, SiteService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../../shared/services';
import { Campaign, ItemGroup, Item, ConversionReportConditions, ConversionReport } from '../../../../shared/models'

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'conversion-report.component.html'
})

export class ConversionReportComponent {
    isLoading: boolean = false;
    isFailed: boolean = false;

    dateRangePicker: any;
    conditions: ConversionReportConditions;
    periodBase = periodBase;
    conversionStatus = conversionStatus;
    selectedCampaign: Item;
    hasCampaignChildren: boolean = false;
    campaignsForSelector: ItemGroup[] = [];
    campaigns = CAMPAIGNS;
    categories = CATEGORIES;
    conversionReports: ConversionReport[];
    tableOptions: any;
    conversionReportColumnName = conversionReportColumnName;
    dataNames = new Array;
    tableColumnHeadName = ['Campaign', 'Transaction ID', 'Click Time', 'Conversion Time', 'Confirmation Time', 'Reward', 'Status'];
    
    constructor(private campaignService: CampaignService,
            private reportService: ReportService,
            private siteService: SiteService,
            private momentService: MomentService,
            private dateRangePickerService: DateRangePickerService,
            private googleChartsService: GoogleChartsService) {
    }
    
    ngOnInit() {
        this.initColumnNames();
        this.initConditions();
        this.loadCampaigns();
    }
    
    initColumnNames() {
        for (var columnName in this.conversionReportColumnName) {
            var isValueProperty = parseInt(columnName, 10) >= 0
            if (isValueProperty) {
                this.dataNames.push(this.conversionReportColumnName[columnName]);
            }
        }
    }
    
    initConditions() {
        let fromDate: string = this.momentService.getDateDaysBefore( dailyReportDefaultFromDateDaysBeforeToday );
        let toDate: string = this.momentService.getDateToday();
        this.dateRangePicker = this.dateRangePickerService.generateOptions( fromDate, toDate );
        this.conditions = new ConversionReportConditions( fromDate, toDate );
    }
    
    loadCampaigns() {
        this.isLoading = true;
        this.campaignService.listAffiliatedCampaigns( this.siteService.getCurrentSiteId() )
            .subscribe(( campaigns: Campaign[] ) => {
                for ( let i = 0; i < campaigns.length; i++ ) {
                    this.campaignsForSelector.push( new ItemGroup( campaigns[i].name, campaigns[i].id ) );
                }
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }
    
    onDateRangeSelected( momentRange: any ) {
        this.conditions.fromDate = this.momentService.formatDate( momentRange.start );
        this.conditions.toDate = this.momentService.formatDate( momentRange.end );
    }
    
    showReport() {
        this.isLoading = true;
        this.isFailed = false;
        this.reportService.getConversionReport( this.siteService.getCurrentSiteId(), this.conditions ).subscribe(
            ( conversionReports: ConversionReport[] ) => {
                this.conversionReports = conversionReports;
                this.drawTable();
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
    
    selectConversionStatus(event) {
        if (event.target.checked) {
            this.conditions.selectedConversionStatus.push(event.target.value);
        } else {
            let index = this.conditions.selectedConversionStatus.indexOf(event.target.value, 0);
            if (index > -1) {
                this.conditions.selectedConversionStatus.splice(index, 1);
            }
        }
    }
    
    selectCampaign( selectedCampaign: Item ) {
        this.selectedCampaign = selectedCampaign;
        if (selectedCampaign != null) {
            this.conditions.selectedCampaignId = Number( selectedCampaign.value );
        } else {
            this.conditions.selectedCampaignId = null;
        }
    }
    
    drawTable() {
        let data: any[][] = this.googleChartsService.jsonArrayToDataTable( this.conversionReports, this.dataNames );
        this.googleChartsService.formatToDate( data, conversionReportColumnType.date );
        data.unshift( this.tableColumnHeadName );

        this.tableOptions = {
            chartType: googleChartsTable.chartType,
            dataTable: data,
            options: googleChartsTable.options
        };
    }
}