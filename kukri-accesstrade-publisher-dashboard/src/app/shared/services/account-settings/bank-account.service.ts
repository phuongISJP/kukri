import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';

import {ApiService} from '../common';
import {BankAccount, Item} from '../../models';
import {localStorageName} from '../../constants';
import {PublisherAccountService} from './publisher-account.service';

@Injectable()
export class BankAccountService {
    initBankAccount = new BehaviorSubject(new BankAccount());
    bankAccount$ = this.initBankAccount.asObservable();

    constructor(private apiService: ApiService, private publisherAccountService: PublisherAccountService) {
    }

    getBankAccount(): Observable<BankAccount> {
        const otpToken = localStorage.getItem(localStorageName.otpToken);
        return this.apiService.getDataWithOtpToken('/v1/publishers/me/bankaccount', otpToken);
    }

    reloadBankAccountAfterUpdate() {
        this.getBankAccount().subscribe(
            data => {
                this.setBankAccount(data);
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

    requestOtp(): Observable<boolean> {
        return this.apiService.getOTP('/v1/publishers/me/otp');
    }

    verifyOtp(otp: string): Observable<any> {
        return this.apiService.getData('/v1/publishers/me/otp/' + otp);
    }
}
