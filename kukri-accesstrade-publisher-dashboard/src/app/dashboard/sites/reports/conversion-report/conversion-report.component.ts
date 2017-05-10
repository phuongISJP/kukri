import { Component } from '@angular/core';
import { CAMPAIGNS } from '../../../../shared/mocks/campaigns';
import { CATEGORIES } from '../../../../shared/mocks/categories';
import { conversionReportColumnName, conversionReportColumnType, localStorageName, dailyReportDefaultFromDateDaysBeforeToday, periodBase, conversionStatus, googleChartsTable } from '../../../../shared/constants';
import { ReportService, CreativeService, CampaignService, SiteService, GoogleChartsService, DateRangePickerService, MomentService } from '../../../../shared/services';
import { Campaign, ItemGroup, Item, ConversionReportConditions, ConversionReport } from '../../../../shared/models'
import { DateBasedReportComponent } from '../date-based-report.component';
import { TranslateService } from 'ng2-translate';
import {forEach} from "@angular/router/src/utils/collection";
import {LoadTranslateService} from "../../../../shared/services/load-translate/translate.service"

@Component( {
    templateUrl: 'conversion-report.component.html'
})

export class ConversionReportComponent extends DateBasedReportComponent {

    // Goolge charts table
    conversionReports: ConversionReport[];
    tableOptions: any;
    
    conditions: ConversionReportConditions;
    periodBase = periodBase;
    conversionStatus = conversionStatus;
    conversionReportColumnName = conversionReportColumnName;
    dataNames: string[] = [];
    tableColumnHeadName = ['Campaign', 'Transaction ID', 'Click Time', 'Conversion Time', 'Confirmation Time', 'Reward', 'Status'];
    
    constructor(
            private reportService: ReportService,
            private googleChartsService: GoogleChartsService,
            creativeService: CreativeService,
            siteService: SiteService,
            campaignService: CampaignService,
            dateRangePickerService: DateRangePickerService,
            momentService: MomentService,
            private translate: TranslateService, private loadTranslate: LoadTranslateService) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService );
    }
    
    ngOnInit() {
        this.initColumnNames();
        this.initConditions();
        this.loadConditions( localStorageName.conversionReport );
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.loadCampaigns();
        this.tableColumnHeadName = this.loadTranslate.loadTranslate(this.tableColumnHeadName);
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
        this.conditions = new ConversionReportConditions( fromDate, toDate );
    }
    
    showReport() {
        this.isLoading = true;
        this.isFailed = false;
        this.reportService.getConversionReport( this.siteService.getCurrentSiteId(), this.conditions ).subscribe(
            ( conversionReports: ConversionReport[] ) => {
                localStorage.setItem( localStorageName.conversionReport, JSON.stringify( this.conditions ) );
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