import { Route } from '@angular/router';

import { ReportComponent } from './report.component';
import { ConversionReportComponent } from './conversion-report/conversion-report.component';
import { CampaignReportComponent } from './campaign-report/campaign-report.component';
import { PublisherSiteReportComponent } from "./publisher-site-report/publisher-site-report.component";

export const ReportRoutes: Route[] = [
    {
        path: 'report',
        component: ReportComponent,
        children: [
            {
                path: 'conversion',
                component: ConversionReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'campaign',
                component: CampaignReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'publisher-site',
                component: PublisherSiteReportComponent,
                pathMatch: 'full'
            }
        ]
    }
];