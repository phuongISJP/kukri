import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { Observable } from 'rxjs';
import 'rxjs/Rx' ;
import {
    ApiService,
    LocalStorageService,
    MomentService
} from '../common';
import { Payment, Month } from '../../models';
import { excelFileMIMEType, zipFileMIMEType } from "../../constants/";

@Injectable()
export class PaymentsService {

    constructor( private apiService: ApiService,
            private localStorageService: LocalStorageService,
            private momentService: MomentService) { }

    getPayments(fromMonth: string, toMonth: string, invoiceNo: string): Observable<Payment[]> {
        return this.apiService.getData(`/v1/publishers/me/payment?fromMonth=${fromMonth}&toMonth=${toMonth}&invoiceNo=${invoiceNo}`);
    }
    
    requestPayments(rewardMonth: Month): Observable<boolean> {
        return this.apiService.putDataAndExtractResult('/v1/publishers/me/payment/request', rewardMonth)
    }
    
    requestConfirm(paidMonth: Month): Observable<boolean> {
        return this.apiService.putDataAndExtractResult('/v1/publishers/me/payment/confirm', paidMonth);
    }
    
    requestReportProblem(rewardMonth: Month): Observable<boolean> {
        return this.apiService.putDataAndExtractResult('/v1/publishers/me/payment/reportproblem', rewardMonth);
    }

    /**
     * Download invoice with chosen month periods
     * @param {string[]} targetMonths - download target months
     * @returns {Observable<any>}
     */
    downloadInvoice( targetMonths: string[] ): Observable<any> {
        let fileName: string = '';
        let fileMIMEType: string = '';
        if ( targetMonths.length > 1 ) {
            fileName = this.createZipFileName();
            fileMIMEType = zipFileMIMEType;
        } else {
            fileName = this.createExcelFileName( targetMonths[0] );
            fileMIMEType = excelFileMIMEType;
        }
        return this.apiService.getBinaryFileData(`/v1/publishers/me/payment/invoice?targetMonths=${targetMonths.join("|")}`, fileName, fileMIMEType);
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
