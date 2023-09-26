import { Routes } from '@angular/router';
import { BankAccountComponent } from './bank-account.component';
import { ShowBankAccountComponent } from './show-bank-account/show-bank-account.component';
import { UpdateBankAccountComponent } from './update-bank-account/update-bank-account.component';
import {FormGuard} from "../../../shared/guards/form.guard";
import {OtpGuard} from "../../../shared/guards/otp.guard";
import {OtpVerificationComponent} from "./otp-verification/otp-verification.component";


export const BankAccountRoutes: Routes = [
    {
        path: 'bank-account',
        component: BankAccountComponent,
        children: [
            {
                path: 'otp-verification',
                component: OtpVerificationComponent,
                pathMatch: 'full',
            },
            {
                path: 'show',
                component: ShowBankAccountComponent,
                pathMatch: 'full',
                canActivate: [OtpGuard],
            },
            {
                path: 'edit',
                component: UpdateBankAccountComponent,
                canDeactivate: [FormGuard],
                canActivate: [OtpGuard],
                pathMatch: 'full'
            }
        ]
    }
];
