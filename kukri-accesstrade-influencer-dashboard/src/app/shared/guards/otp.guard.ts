/**
 * * Title: OTP Guard
 * * Description: OTP Guard is a guard that can be used to prevent the user from navigating away from a page without entering OTP.
 * * Created by: Tan Nguyen
 * * Version: 1.0
 * * Usage: Can refer to otp-verification.component.ts & bank-account.routes.ts
 */
import {Injectable, OnInit} from '@angular/core';
import {ActivatedRoute, CanActivate, NavigationEnd, NavigationStart, Router, UrlTree} from '@angular/router';
import {Observable} from 'rxjs';
import {BankAccountService} from '../services';

@Injectable({
    providedIn: 'root',
})
export class OtpGuard implements CanActivate {
    targetUrl: string | null = null;
    target: string | null = null;

    constructor(private router: Router, private route: ActivatedRoute) {
        this.router.events
            .subscribe((event) => {
                if (event instanceof NavigationStart) {
                    this.targetUrl = event.url;
                }
            });
    }

    enteredOtpValue: string | null = null;
    isValidOtp = false;

    canActivate(): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
        if (!this.isValidOtp) {
            if (this.target === 'edit') {
                this.router.navigate(['dashboard/account/bank-account/otp-verification'], {
                    queryParams: {target: 'edit'},
                    queryParamsHandling: 'merge'
                });
            } else {
                this.router.navigate(['dashboard/account/bank-account/otp-verification'],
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
