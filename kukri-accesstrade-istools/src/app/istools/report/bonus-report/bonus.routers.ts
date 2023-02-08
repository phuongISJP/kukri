import {Routes} from '@angular/router';
import {BonusReportComponent} from './bonus-report.component';
import {BonusMappingComponent} from './bonus-mapping/bonus-mapping.component';

export const BonusRoutes: Routes = [
    {
        path: 'bonus',
        component: BonusReportComponent,
        pathMatch: 'full'
    },
    {
        path: 'bonus/mapping/:id',
        component: BonusMappingComponent,
        pathMatch: 'full'
    }
];