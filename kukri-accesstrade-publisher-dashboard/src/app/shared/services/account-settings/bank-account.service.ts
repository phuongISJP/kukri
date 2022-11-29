import {Injectable} from '@angular/core';
import {Http} from '@angular/http';
import {BehaviorSubject, Observable} from 'rxjs';

import {ApiService} from '../common';
import {BankAccount, Item} from '../../models';

@Injectable()
export class BankAccountService {
    initBankAccount = new BehaviorSubject(new BankAccount());
    bankAccountIsRequest = new BehaviorSubject<boolean>(false);
    currenBankAccount = this.initBankAccount.asObservable();
    bankAccountIsRequest$ = this.bankAccountIsRequest.asObservable();

    constructor(private http: Http, private apiService: ApiService) {
    }

    getBankAccount(): Observable<BankAccount> {
        return this.apiService.getData('/v1/publishers/me/bankaccount');
    }

    updateBankAccount(formData: FormData): Observable<boolean> {
        return this.apiService.putFormDataAndExtractResult('/v1/publishers/me/bankaccount', formData);
    }

    listBank(): Observable<Item[]> {
        return this.apiService.getData('/v1/banks');
    }

    /** Set bank account to share with other components
     * @param bankAccount - bank account data
     */
    setBankAccount(bankAccount: BankAccount) {
        this.initBankAccount.next(bankAccount);
    }

    /** Set status bank account requests to share with other components
     * @param isRequest
     * true: request bank account
     * false: bank account already added
     */
    setBankAccountRequestItems(isRequest: boolean) {
        this.bankAccountIsRequest.next(isRequest);
    }

    checkBankAccountIsRequest(bankAccount: BankAccount) {
        return !!bankAccount
    }

    reloadBankAccountAfterUpdate() {
        this.getBankAccount().subscribe(
            data => {
                let isRequest = !this.checkBankAccountIsRequest(data);
                this.setBankAccount(data);
                this.setBankAccountRequestItems(isRequest);
            }
        );
    }
}