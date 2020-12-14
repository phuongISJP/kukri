import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import 'rxjs/Rx' ;
import {
    ApiService,
    LocalStorageService,
    MomentService
} from '../common';
import { Payment, Month, Date } from '../../models';
import { excelFileMIMEType, zipFileMIMEType } from "../../constants/";

@Injectable()
export class PaymentsService {

    constructor( private apiService: ApiService,
            private localStorageService: LocalStorageService,
            private momentService: MomentService) { }

    getPayments(fromMonth: string, toMonth: string, invoiceNumber: string): Observable<Payment[]> {
        return this.apiService.getData( `/v1/publishers/me/payment?fromMonth=${fromMonth}&toMonth=${toMonth}&invoiceNumber=${invoiceNumber}` );
    }
    
    requestPayments(rewardMonth: Month): Observable<boolean> {
        return this.apiService.putDataAndExtractResult('/v1/publishers/me/payment/request', rewardMonth)
    }
    
    requestConfirm(paidDate: Date): Observable<boolean> {
        return this.apiService.putDataAndExtractResult('/v1/publishers/me/payment/confirm', paidDate);
    }
    
    requestReportProblem(rewardMonth: Month): Observable<boolean> {
        return this.apiService.putDataAndExtractResult('/v1/publishers/me/payment/reportproblem', rewardMonth);
    }

    /**
     * Download invoice with chosen month periods
     * @param {string[]} targetDates - download target dates
     * @returns {Observable<any>}
     */
    downloadInvoice( targetDates: string[] ): Observable<any> {
        let fileName: string = '';
        let fileMIMEType: string = '';
        if ( targetDates.length > 1 ) {
            fileName = this.createZipFileName();
            fileMIMEType = zipFileMIMEType;
        } else {
            fileName = this.createExcelFileName( targetDates[0] );
            fileMIMEType = excelFileMIMEType;
        }
        return this.apiService.getBinaryFileData(`/v1/publishers/me/payment/invoice?targetDates=${targetDates.join("|")}`, fileName, fileMIMEType);
    }

    /**
     * Made public for testing.
     */
    createZipFileName(): string {
        let localDateTime = this.momentService.getDateTimeWithTimezone(
                this.localStorageService.getStringItem('zoneId') );
        let dateTime = this.momentService.formatDate( 
                localDateTime, this.momentService.dateTimeFormat);
        return `Invoice_Receipt_${dateTime}.zip`;
    }

    /**
     * Made public for testing.
     */
    createExcelFileName(targetMonth: string): string {
        let yearMonth = this.momentService.formatMonth(
                this.momentService.getMomentDate( this.momentService.getStartDateOfMonth( targetMonth ) ),
                this.momentService.monthFormat );
        let accountId = this.localStorageService.getStringItem('accountId');
        return `Invoice_Receipt_${yearMonth}_publisher_${accountId}.xls`;
    }
}
