import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import 'rxjs/Rx' ;
import {
    ApiService
} from '../common';
import { Payment } from '../../models';

@Injectable()
export class PaymentsService {

    constructor( private apiService: ApiService) { }

    getPayments(fromMonth: string, toMonth: string, invoiceNumber: string): Observable<Payment[]> {
        return this.apiService.getData( `/v1/publishers/me/payment?fromMonth=${fromMonth}&toMonth=${toMonth}&invoiceNumber=${invoiceNumber}` );
    }
}
