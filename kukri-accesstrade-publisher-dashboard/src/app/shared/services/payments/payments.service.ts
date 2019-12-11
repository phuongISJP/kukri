import { Injectable } from '@angular/core';
import { Http, Response } from '@angular/http';
import { Observable } from 'rxjs';
import 'rxjs/Rx' ;
import { ApiService } from '../common';
import { Payment, Month } from '../../models';
import { invoiceDefaultFileName, excelFileMIMEType } from "../../constants/";

@Injectable()
export class PaymentsService {
    constructor( private apiService: ApiService) { }
    
    getPayments(fromMonth: string, toMonth: string, invoiceNumber: string): Observable<Payment[]> {
        return this.apiService.getData(`/v1/publishers/me/payment?fromMonth=${fromMonth}&toMonth=${toMonth}&invoiceNumber=${invoiceNumber}`);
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
     * @param targetMonths - this variable format should be a string like this ("yyyy-mm|yyyy-mm|yyyy-mm")
     * @returns {Observable<any>}
     */
    downloadInvoice(targetMonths: string): Observable<any> {
      return this.apiService.getBinaryFileData(`/v1/publishers/me/payment/invoice?targetMonths=${targetMonths}`, invoiceDefaultFileName, excelFileMIMEType);
    }

}
