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
    
    updateBankAccount(formData: FormData): Observable<boolean> {
        return this.apiService.putFormDataAndExtractResult('/v1/publishers/me/bankaccount', formData);
    }

    listBank(): Observable<Item[]> {
        return this.apiService.getData('/v1/banks');
    }
}