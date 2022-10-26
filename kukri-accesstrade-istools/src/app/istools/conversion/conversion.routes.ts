import { Routes } from '@angular/router';
import { ConversionComponent } from './conversion.component';
import { MassApprovalComponent } from './mass-approval/mass-approval.component';
import { RegisterWithClickIdComponent } from './register-with-click-id/register-with-click-id.component';
import { PaymentMassUpdateComponent } from './payment-mass-update/payment-mass-update.component';
import { RegisterConversionCsvComponent } from './register-conversion-csv/register-conversion-csv.component';
import {PaymentTaxMassUpdateComponent} from './payment-tax-mass-update/payment-tax-mass-update.component';

export const ConversionRoutes: Routes = [
    {
        path: 'conversion',
        component: ConversionComponent,
        children: [
            {
                path: 'mass-approval',
                component: MassApprovalComponent,
                pathMatch: 'full'
            },
            {
                path: 'register-with-click-id',
                component: RegisterWithClickIdComponent,
                pathMatch: 'full'
            },
            {
                path: 'payment-mass-update',
                component: PaymentMassUpdateComponent,
                pathMatch: 'full'
            },
            {
                path: 'register-csv',
                component: RegisterConversionCsvComponent,
                pathMatch: 'full'
            },
            {
                path: 'payment-tax-mass-update',
                component: PaymentTaxMassUpdateComponent,
                pathMatch: 'full'
            }
        ]
    }
];
