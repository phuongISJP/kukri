import {Routes} from '@angular/router';
import {BankAccountComponent} from './bank-account.component';
import {OtpVerificationComponent} from './otp-verification/otp-verification.component';
import {NewBankAccountComponent} from './new-bank-account/new-bank-account.component';
import {OtpGuard} from '../../shared/guards/otp.guard';
import {BankAccountEditorComponent} from './bank-account-editor/bank-account-editor.component';
import {BankAccountDetailsComponent} from './bank-account-details/bank-account-details.component';
export const BankAccountRoutes: Routes = [
    {
        path: 'bank-account',
        component: BankAccountComponent,
        children: [
            {
                path: 'otp-verification',
                component: OtpVerificationComponent,
                pathMatch: 'full',
                data: { animation: 'OtpVerification'}
            },
            {
                path: 'new',
                component: NewBankAccountComponent,
                pathMatch: 'full',
                data: { animation: 'NewBankAccount'},
                canActivate: [OtpGuard]
            },
            {
                path: 'edit',
                component: BankAccountEditorComponent,
                pathMatch: 'full',
                data: { animation: 'EditBankAccount'},
                canActivate: [OtpGuard]
            },
            {
                path: '',
                component: BankAccountDetailsComponent,
                pathMatch: 'full',
                canActivate: [OtpGuard]
            }
        ]
    }
];
