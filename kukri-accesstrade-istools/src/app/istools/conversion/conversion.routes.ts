import { Routes } from '@angular/router';
import { ConversionComponent } from './conversion.component';
import { MassApprovalComponent } from './mass-approval/mass-approval.component';

export const ConversionRoutes: Routes = [
    {
        path: 'conversion',
        component: ConversionComponent,
        children: [
            {
                path: 'mass-approval',
                component: MassApprovalComponent,
                pathMatch: 'full'
            }
        ]
    }
];