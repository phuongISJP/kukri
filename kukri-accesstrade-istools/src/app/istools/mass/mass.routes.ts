import { Routes } from '@angular/router';
import { MassComponent } from './mass.component';
import { AffiliationMassRestrictionComponent } from './affiliation-mass-restriction/affiliation-mass-restriction.component';

export const MassRoutes: Routes = [
    {
        path: 'mass',
        component: MassComponent,
        children: [
            {
                path: 'affiliation-mass-restriction',
                component: AffiliationMassRestrictionComponent,
                pathMatch: 'full'
            }
        ]
    }
];