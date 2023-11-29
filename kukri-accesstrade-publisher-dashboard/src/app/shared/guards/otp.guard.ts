/**
 * * Title: OTP Guard
 * * Description: OTP Guard is a guard that can be used to prevent the user from navigating away from a page without entering OTP.
 * * Created by: Tan Nguyen
 * * Version: 1.0
 * * Usage: Can refer to otp-verification.component.ts & bank-account.routes.ts
 */
import {Injectable} from '@angular/core';
import {
    ActivatedRouteSnapshot,
    CanActivate,
    NavigationStart,
    Router,
    RouterStateSnapshot,
    UrlTree
} from '@angular/router';
import {Observable} from 'rxjs';
import {AccountTabPath} from "../constants";
import {BankAccountService} from '../services';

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
    isValidOtp: boolean = false;

    canActivate(): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
        console.log('canActivate', this.isValidOtp);
        if (!this.isValidOtp) {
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
}
