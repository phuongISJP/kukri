import { Routes } from '@angular/router';
import { ConversionReportComponent } from './conversion-report.component';
import { CampaignConversionComponent } from './campaign-conversion/campaign-conversion.component';
import { CampaignSummaryComponent } from './campaign-summary/campaign-summary.component';
export const ConversionReportRoutes: Routes = [
    {
        path: 'conversion',
        component: ConversionReportComponent,
        children: [
            
            {
                path: 'campaign-summary',
                component: CampaignSummaryComponent,
                pathMatch: 'full'
            },
            {
                path: 'details',
                component: CampaignConversionComponent,
                pathMatch: 'full'
            }
        ],

    }
];
