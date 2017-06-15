import { Component } from '@angular/core';
import { localStorageName, dailyReportDefaultFromDateDaysBeforeToday, periodBase, conversionStatus } from '../../../../shared/constants';
import { ReportService, CreativeService, CampaignService, SiteService, DateRangePickerService, MomentService } from '../../../../shared/services';
import { Campaign, ItemGroup, Item, ConversionReportConditions, ConversionReport } from '../../../../shared/models'
import { ThousandsSeparatorPipe } from '../../../../shared/pipes';
import { DateBasedReportComponent } from '../date-based-report.component';
import { TranslateService } from 'ng2-translate';
import {forEach} from "@angular/router/src/utils/collection";
import {LoadTranslateService} from "../../../../shared/services/load-translate/translate.service";

@Component( {
    templateUrl: 'conversion-report.component.html'
})

export class ConversionReportComponent extends DateBasedReportComponent {
    conversionReports: ConversionReport[];
    conditions: ConversionReportConditions;
    periodBase = periodBase;
    conversionStatus = conversionStatus;
    selectedConversionTransactionId: string = "";
    
    constructor(
            private reportService: ReportService,
            private thousandsSeparatorPipe: ThousandsSeparatorPipe,
            creativeService: CreativeService,
            siteService: SiteService,
            campaignService: CampaignService,
            dateRangePickerService: DateRangePickerService,
            momentService: MomentService,
            private translate: TranslateService, private  loadTranslate: LoadTranslateService) {
        super( creativeService, siteService, campaignService, dateRangePickerService, momentService );
    }
    
    ngOnInit() {
        this.initConditions();
        this.loadConditions( localStorageName.conversionReport );
        this.initDateRangePicker( this.conditions.fromDate, this.conditions.toDate );
        this.loadCampaigns();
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
    
    toggleConversion( conversionTransactionId: string ) {
        if (this.selectedConversionTransactionId != conversionTransactionId) {
            this.selectedConversionTransactionId = conversionTransactionId;
        } else {
            this.selectedConversionTransactionId = '';
        }
    }
}