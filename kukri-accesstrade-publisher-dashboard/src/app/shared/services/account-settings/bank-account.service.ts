import {Injectable} from '@angular/core';
import {Http} from '@angular/http';
import {BehaviorSubject, Observable} from 'rxjs';

import {ApiService} from '../common';
import {BankAccount, Item} from '../../models';

@Injectable()
export class BankAccountService {
    initBankAccount = new BehaviorSubject(new BankAccount());
    bankAccountIsRequired = new BehaviorSubject<boolean>(false);
    bankAccount$ = this.initBankAccount.asObservable();
    bankAccountIsRequired$ = this.bankAccountIsRequired.asObservable();

    constructor(private http: Http, private apiService: ApiService) {
    }

    getBankAccount(): Observable<BankAccount> {
        return this.apiService.getData('/v1/publishers/me/bankaccount');
    }

    reloadBankAccountAfterUpdate() {
        this.getBankAccount().subscribe(
            data => {
                let isRequired = !this.checkBankAccountIsRequired(data);
                this.setBankAccount(data);
                this.setBankAccountIsRequired(isRequired);
            }
        );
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
     * @param isRequired
     * true: request bank account
     * false: bank account already added
     */
    setBankAccountIsRequired(isRequired: boolean) {
        this.bankAccountIsRequired.next(isRequired);
    }

    /** Check status of bank account is request or not
     * @param bankAccount - bank account data
     * @returns {boolean} - boolean - true: request bank account, false: bank account already added
     */
    checkBankAccountIsRequired(bankAccount: BankAccount) {
        return (
            !!bankAccount &&
            !!bankAccount.bankId &&
            !!bankAccount.bankName &&
            !!bankAccount.branchName &&
            !!bankAccount.zipCode &&
            !!bankAccount.address &&
            !!bankAccount.currency &&
            !!bankAccount.accountHolderName &&
            !!bankAccount.accountNumber
        );
    }
}