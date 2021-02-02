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
    
    requestConfirm(invoiceNumber: string): Observable<boolean> {
        return this.apiService.putDataAndExtractResult('/v1/publishers/me/payment/confirm', {invoiceNumber: invoiceNumber});
    }
    
    requestReportProblem(rewardMonth: Month): Observable<boolean> {
        return this.apiService.putDataAndExtractResult('/v1/publishers/me/payment/reportproblem', rewardMonth);
    }

    /**
     * Download invoice with chosen date periods
     * @param {string[]} targetDates - download target dates
     * @returns {Observable<any>}
     */
    downloadInvoice( targetInvoiceNumbers: string[] ): Observable<any> {
        let fileName: string = '';
        let fileMIMEType: string = '';
        if ( targetInvoiceNumbers.length > 1 ) {
            fileName = this.createZipFileName();
            fileMIMEType = zipFileMIMEType;
        } else {
            fileName = this.createExcelFileName( targetInvoiceNumbers[0] );
            fileMIMEType = excelFileMIMEType;
        }
        return this.apiService.getBinaryFileData(`/v1/publishers/me/payment/invoice?targetInvoiceNumbers=${targetInvoiceNumbers.join("|")}`, fileName, fileMIMEType);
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
    createExcelFileName(targetDate: string): string {
        let date = this.momentService.formatDate(
                this.momentService.getMomentDate( targetDate ), this.momentService.dateFormat );
        let accountId = this.localStorageService.getStringItem( 'accountId' );
        return `Invoice_Receipt_${date}_publisher_${accountId}.xls`;
    }
}
