import {Routes} from '@angular/router';
import {ConversionComponent} from './conversion.component';
import {MassApprovalComponent} from './mass-approval/mass-approval.component';
import {RegisterWithClickIdComponent} from './register-with-click-id/register-with-click-id.component';
import {PaymentMassUpdateComponent} from './payment-mass-update/payment-mass-update.component';
import {RegisterConversionCsvComponent} from './register-conversion-csv/register-conversion-csv.component';
import {PaymentTaxMassUpdateComponent} from './payment-tax-mass-update/payment-tax-mass-update.component';
import {UpdateTotalPriceComponent} from './update-total-price/update-total-price.component';
import {AutoUpdateRankComponent} from "./auto-update-rank/auto-update-rank.component";
import {PublisherIdsComponent} from "./auto-update-rank/publisher-ids/publisher-ids.component";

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
            },
            {
                path: 'update-total-price',
                component: UpdateTotalPriceComponent,
                pathMatch: 'full'
            },
            {
                path: 'auto-update-rank',
                component: AutoUpdateRankComponent,
                pathMatch: 'full'
            },
            {
                path: 'auto-update-rank/target-publisher-ids/:campaignId',
                component: PublisherIdsComponent,
                pathMatch: 'full'
            },
            {
                path: 'auto-update-rank/exclude-publisher-ids/:campaignId',
                component: PublisherIdsComponent,
                pathMatch: 'full'
            }
        ]
    }
];
