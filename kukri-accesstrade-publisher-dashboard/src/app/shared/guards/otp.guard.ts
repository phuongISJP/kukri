/**
 * * Title: OTP Guard
 * * Description: OTP Guard is a guard that can be used to prevent the user from navigating away from a page without entering OTP.
 * * Created by: Tan Nguyen
 * * Version: 1.0
 * * Usage: Can refer to otp-verification.component.ts & bank-account.routes.ts
 */
import {Injectable} from '@angular/core';
import {CanActivate, NavigationStart, Router, UrlTree} from '@angular/router';
import {Observable} from 'rxjs';
import {AccountTabPath} from "../constants";
import {BankAccountService} from '../services';
import {switchMap} from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
})
export class OtpGuard implements CanActivate {
    targetUrl: string | null = null;

    constructor(private router: Router, private bankAccountService: BankAccountService) {
        this.router.events
            .subscribe((event) => {
                if (event instanceof NavigationStart) {
                    this.targetUrl = event.url;
                }
            });
    }

    enteredOtpValue: string | null = null;

    canActivate(): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
        const isOTPValid = this.validateOTP(this.enteredOtpValue);
        if (!isOTPValid) {
            if (this.targetUrl && this.targetUrl.includes('edit')) {
                this.router.navigate([AccountTabPath.otpVerification], {
                    queryParams: {target: 'edit'},
                    queryParamsHandling: 'merge'
                });
            } else {
                this.router.navigate([AccountTabPath.otpVerification],
                    {
                        queryParams: {target: 'show'},
                        queryParamsHandling: 'merge'
                    });
            }
            return false;
        } else {
            return true;
        }
    }
    validateOTP(otp: string | null): boolean {
        const storedOTP = '123456';
        return otp === storedOTP;
    }
}
