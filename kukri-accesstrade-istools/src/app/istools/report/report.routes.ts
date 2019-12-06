import { Routes } from '@angular/router';
import { ReportComponent } from './report.component';
import { ConversionReportComponent } from './conversion-report/conversion-report.component';
import { CampaignReportComponent } from './campaign-report/campaign-report.component';
import { SiteReportComponent } from './site-report/site-report.component';
import { DailyReportComponent } from './daily-report/daily-report.component';
import { PublisherOnboardingEmailReportComponent } from './publisher-onboarding-email-report/publisher-onboarding-email-report.component';

export const ReportRoutes: Routes = [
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
                path: 'daily',
                component: DailyReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'publisher-site',
                component: SiteReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'publisher-onboarding-email',
                component: PublisherOnboardingEmailReportComponent,
                pathMatch: 'full'
            }
        ]
    }
];