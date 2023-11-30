import {Injectable} from '@angular/core';
import {Http} from '@angular/http';
import {BehaviorSubject, Observable} from 'rxjs';

import {ApiService} from '../common';
import {BankAccount, Item} from '../../models';
import {localStorageName} from '../../constants';

@Injectable()
export class BankAccountService {
    initBankAccount = new BehaviorSubject(new BankAccount());
    bankAccountIsRequired = new BehaviorSubject<boolean>(false);
    bankAccount$ = this.initBankAccount.asObservable();
    bankAccountIsRequired$ = this.bankAccountIsRequired.asObservable();

    constructor(private http: Http, private apiService: ApiService) {
    }

    getBankAccount(): Observable<BankAccount> {
        const otpToken = localStorage.getItem(localStorageName.otpToken);
        console.log('otpToken', otpToken);
        return this.apiService.getDataWithOtpToken('/v1/publishers/me/bankaccount', otpToken);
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
        const otpToken = localStorage.getItem(localStorageName.otpToken);
        return this.apiService.putFormDataWithOtpToken('/v1/publishers/me/bankaccount', formData, otpToken);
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
     */
    setBankAccountIsRequired(isRequired: boolean) {
        this.bankAccountIsRequired.next(isRequired);
    }

    /** Check status of bank account is request or not
     * @param bankAccount - bank account data
     * @returns {boolean} - boolean - false: request bank account, true: bank account already added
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

    requestOtp(): Observable<boolean> {
        return this.apiService.getOTP('/v1/publishers/me/otp');
    }

    verifyOtp(otp: string): Observable<any> {
        return this.apiService.getData('/v1/publishers/me/otp/' + otp);
    }
}
