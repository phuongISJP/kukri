import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';
import { ApiService } from '../common';
import { SummaryReports, CustomReports, CustomReportConditions, DailyReports, DailyReportConditions, MonthlyReports, MonthlyReportConditions, ConversionReport, ConversionReportConditions, CreativeReport, MonthlyDeviceReport, DailyDeviceReport, DailyCreativeReportConditions, DailyCreativeReports } from '../../models';
import { apiParamSeparator, localStorageName, conversionStatus, deviceType } from '../../constants';

@Injectable()
export class ReportService {
    constructor(
        private http: Http,
        private apiService: ApiService ) { }

    getDailyReport( siteId: number, conditions: DailyReportConditions, isInDateRangeComparison: boolean ): Observable<DailyReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( isInDateRangeComparison ) {
            parameters.push( `compareFromDate=${conditions.compareFromDate}` );
            parameters.push( `compareToDate=${conditions.compareToDate}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/reports/custom?${parameters.join( apiParamSeparator )}` );
    }

    getMonthlyReport( siteId: number, conditions: MonthlyReportConditions, isInMonthRangeComparison: boolean ): Observable<MonthlyReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromMonth=${conditions.fromMonth}`,
            `toMonth=${conditions.toMonth}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( isInMonthRangeComparison ) {
            parameters.push( `compareFromMonth=${conditions.compareFromMonth}` );
            parameters.push( `compareToMonth=${conditions.compareToMonth}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/reports/monthly?${parameters.join( apiParamSeparator )}` );
    }

    getCustomReport( siteId: number, conditions: CustomReportConditions, isInDateRangeComparison: boolean ): Observable<CustomReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( conditions.selectedDeviceType != deviceType.all ) {
            parameters.push( `deviceType=${conditions.selectedDeviceType}` );
        }

        if ( isInDateRangeComparison ) {
            parameters.push( `compareFromDate=${conditions.compareFromDate}` );
            parameters.push( `compareToDate=${conditions.compareToDate}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );

            if ( conditions.selectedCreativeId && Number( conditions.selectedCreativeId ) > 0 ) {
                parameters.push( `creativeId=${conditions.selectedCreativeId}` );
            }
        }

        return this.apiService.getData( `/v1/publishers/me/reports/custom?${parameters.join( apiParamSeparator )}` );
    }

    getSummaryReport(): Observable<SummaryReports> {
        return this.apiService.getData( `/v1/publishers/me/reports/summary` );
    }
    
    getConversionReport( siteId: number, conditions: ConversionReportConditions ): Observable<ConversionReport[]> {
        let parameters: string[] = [
                                    `siteId=${siteId}`,
                                    `fromDate=${conditions.fromDate}`,
                                    `toDate=${conditions.toDate}`,
                                    `periodBase=${conditions.selectedPeriodBase}`];
    
        if ( conditions.selectedConversionStatus.length > 0 ) {
            parameters.push( `conversionStatuses=${conditions.selectedConversionStatus.join("|")}` );
        }
        
        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }
        
        return this.apiService.getData(`/v1/publishers/me/reports/conversion?${parameters.join( apiParamSeparator )}`);
    }
    
    getCreativeReport( siteId: number, conditions: DailyReportConditions, isInDateRangeComparison: boolean ): Observable<CreativeReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( isInDateRangeComparison ) {
            parameters.push( `compareFromDate=${conditions.compareFromDate}` );
            parameters.push( `compareToDate=${conditions.compareToDate}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/reports/creative?${parameters.join( apiParamSeparator )}` );
    }
    
    getMonthlyDeviceReport( siteId: number, conditions: MonthlyReportConditions ): Observable<MonthlyDeviceReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromMonth=${conditions.fromMonth}`,
            `toMonth=${conditions.toMonth}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/reports/monthly/device?${parameters.join( apiParamSeparator )}` );
    }
    
    getDailyDeviceReport( siteId: number, conditions: DailyReportConditions ): Observable<DailyDeviceReport[]> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );
        }

        return this.apiService.getData( `/v1/publishers/me/reports/daily/device?${parameters.join( apiParamSeparator )}` );
    }
    
    getDailyCreativeReport( siteId: number, conditions: DailyCreativeReportConditions, isInDateRangeComparison: boolean ): Observable<DailyCreativeReports> {
        let parameters: string[] = [
            `siteId=${siteId}`,
            `fromDate=${conditions.fromDate}`,
            `toDate=${conditions.toDate}`];

        if ( conditions.selectedConversionStatus != conversionStatus.all ) {
            parameters.push( `conversionStatus=${conditions.selectedConversionStatus}` );
        }

        if ( isInDateRangeComparison ) {
            parameters.push( `compareFromDate=${conditions.compareFromDate}` );
            parameters.push( `compareToDate=${conditions.compareToDate}` );
        }

        if ( conditions.selectedCampaignId && Number( conditions.selectedCampaignId ) > 0 ) {
            parameters.push( `campaignId=${conditions.selectedCampaignId}` );

            if ( conditions.selectedCreativeId && Number( conditions.selectedCreativeId ) > 0 ) {
                parameters.push( `creativeId=${conditions.selectedCreativeId}` );
            }
        }

        return this.apiService.getData( `/v1/publishers/me/reports/custom?${parameters.join( apiParamSeparator )}` );
    }
}