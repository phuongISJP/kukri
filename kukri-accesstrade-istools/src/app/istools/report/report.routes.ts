import { Route } from '@angular/router';

import { ReportComponent } from './report.component';
import { ConversionReportComponent } from './conversion-report/conversion-report.component';

export const ReportRoutes: Route[] = [
    {
        path: 'report',
        component: ReportComponent,
        children: [
            {
                path: 'conversion',
                component: ConversionReportComponent,
                pathMatch: 'full'
            }
        ]
    }
];