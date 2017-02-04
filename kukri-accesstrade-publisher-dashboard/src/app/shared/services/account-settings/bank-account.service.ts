import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';
 
import { ApiService } from '../common';
import { BankAccount } from '../../models';
 
@Injectable()
export class BankAccountService {
    constructor( private http: Http, private apiService: ApiService) { }
 
    getBankAccount(): Observable<BankAccount> {
        return this.apiService.getData('/v1/publishers/me/bankaccount');
    }
    
    updateBankAccount(bankAccount: BankAccount): Observable<boolean> {
        return this.apiService.postDataAndExtractResult('/v1/publishers/me/bankaccount', bankAccount);
    }
}