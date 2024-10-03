import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
 
import { ApiService } from '../common';
import { BankAccount, Item } from '../../models';
 
@Injectable()
export class BankAccountService {
    constructor(private apiService: ApiService) { }
 
    getBankAccount(): Observable<BankAccount> {
        const otpToken = localStorage.getItem('otpToken');
        return this.apiService.getDataWithOtpToken('/v1/publishers/me/bankaccount', otpToken);
    }
    
    updateBankAccount(formData: FormData): Observable<boolean> {
        const otpToken = localStorage.getItem('otpToken');
        return this.apiService.putFormDataWithOtpToken('/v1/publishers/me/bankaccount', formData, otpToken);
    }

    listBank(): Observable<Item<string>[]> {
        return this.apiService.getData('/v1/banks');
    }

    requestOtp(): Observable<boolean> {
        return this.apiService.getOTP('/v1/publishers/me/otp');
    }

    verifyOtp(otp: string): Observable<any> {
        return this.apiService.getData('/v1/publishers/me/otp/' + otp);
    }
}