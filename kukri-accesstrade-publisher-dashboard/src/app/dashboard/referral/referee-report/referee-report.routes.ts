import { Route } from '@angular/router';
import { RefereeReportComponent } from './referee-report.component';

export const RefereeReportRoutes: Route[] = [
    {
        path: 'referee-report',
        component: RefereeReportComponent,
        pathMatch: 'full'
    }
];