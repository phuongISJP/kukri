import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';
import { ApiService } from '../common';
import { Payment, Month } from '../../models'
 
@Injectable()
export class PaymentsService {
    constructor( private apiService: ApiService) { }
    
    getPayments(fromMonth: string, toMonth: string): Observable<Payment[]> {
        return this.apiService.getData(`/v1/publishers/me/payment?fromMonth=${fromMonth}&toMonth=${toMonth}`);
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

    downloadInvoice(targetMonths: string):any{
        return this.apiService.getData(`/v1/publishers/me/payment/invoice?targetMonths=${targetMonths}`);
    }
}
