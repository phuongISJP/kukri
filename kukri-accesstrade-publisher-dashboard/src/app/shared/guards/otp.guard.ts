import {CanActivate, Router, UrlTree} from "@angular/router";
import {Observable} from "rxjs";
import {Injectable} from "@angular/core";
@Injectable({
    providedIn: 'root',
})


export class OtpGuard implements CanActivate {
    constructor(private router: Router) {}
    canActivate(
    ): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
        const shouldShowOTP = this.shouldShowOTP();

        if (shouldShowOTP) {
            this.router.navigate(['dashboard']);
            return false;
        }

        return true;
    }

    shouldShowOTP(): boolean {
        const isLoggedIn = true;
        const hasBankAccountAccess = true;

        return isLoggedIn && hasBankAccountAccess;
    }

    validateOTP(otp: string | null): boolean {
        const storedOTP = '123456';
        return otp === storedOTP;
    }
}