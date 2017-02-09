import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';
 
import { ApiService } from '../common';
import { BankAccount, Item } from '../../models';
 
@Injectable()
export class BankAccountService {
    constructor( private http: Http, private apiService: ApiService) { }
 
    getBankAccount(): Observable<BankAccount> {
        return this.apiService.getData('/v1/publishers/me/bankaccount');
    }
    
    updateBankAccount(bankAccount: BankAccount): Observable<boolean> {
        return this.apiService.putDataAndExtractResult('/v1/publishers/me/bankaccount', bankAccount);
    }
    
    listBank(): Observable<Item[]> {
        return this.apiService.getData('/v1/banks');
    }
}