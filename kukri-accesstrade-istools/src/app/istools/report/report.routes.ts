import {Routes} from '@angular/router';
import {ReportComponent} from './report.component';
import {ConversionReportComponent} from './conversion-report/conversion-report.component';
import {CampaignReportComponent} from './campaign-report/campaign-report.component';
import {SiteReportComponent} from './site-report/site-report.component';
import {DailyReportComponent} from './daily-report/daily-report.component';
import {OnboardingEmailReportComponent} from './onboarding-email-report/onboarding-email-report.component';
import {NewCampaignReportComponent} from './new-campaign-report/new-campaign-report.component';
import {BonusRoutes} from './bonus-report/bonus.routers';

export const ReportRoutes: Routes = [
    {
        path: 'report',
        component: ReportComponent,
        children: [
            ...BonusRoutes,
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
                path: 'new-campaign',
                component: NewCampaignReportComponent,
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
                path: 'onboarding-email',
                component: OnboardingEmailReportComponent,
                pathMatch: 'full'
            },
        ]
    }
];