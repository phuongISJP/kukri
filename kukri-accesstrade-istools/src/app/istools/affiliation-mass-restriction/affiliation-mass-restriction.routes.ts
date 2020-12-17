import { Routes } from '@angular/router';
import { AffiliationMassRestrictionComponent } from './affiliation-mass-restriction.component';

export const AffiliationMassRestrictionRouters: Routes = [
    {
        path: 'affiliation-mass-restriction',
        component: AffiliationMassRestrictionComponent,
        pathMatch: 'full'
    }
];