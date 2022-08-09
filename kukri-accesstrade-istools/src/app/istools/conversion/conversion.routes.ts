import { Routes } from '@angular/router';
import { ConversionComponent } from './conversion.component';
import { MassApprovalComponent } from './mass-approval/mass-approval.component';
import { RegisterWithClickIdComponent } from './register-with-click-id/register-with-click-id.component';
import { PaymentMassUpdateComponent } from './payment-mass-update/payment-mass-update.component';
import { UpdateTotalPriceComponent } from './update-total-price/update-total-price.component';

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
                path: 'csv-update-total-price',
                component: UpdateTotalPriceComponent,
                pathMatch: 'full'
            }
        ]
    }
];