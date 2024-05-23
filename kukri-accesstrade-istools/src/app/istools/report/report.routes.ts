import {Routes} from '@angular/router';
import {ReportComponent} from './report.component';
import {ConversionReportComponent} from './conversion-report/conversion-report.component';
import {CampaignReportComponent} from './campaign-report/campaign-report.component';
import {SiteReportComponent} from './site-report/site-report.component';
import {DailyReportComponent} from './daily-report/daily-report.component';
import {OnboardingEmailReportComponent} from './onboarding-email-report/onboarding-email-report.component';
import {NewCampaignReportComponent} from './new-campaign-report/new-campaign-report.component';
import {BonusRoutes} from './bonus-report/bonus.routers';
import { NewSiteReportComponent } from './new-site-report/new-site-report.component';
import { NewDailyReportComponent } from './new-daily-report/new-daily-report.component';
import { NewConversionReportComponent } from './new-conversion-report/new-conversion-report.component';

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
                path: 'new-conversion',
                component: NewConversionReportComponent,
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
                path: 'new-daily',
                component: NewDailyReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'publisher-site',
                component: SiteReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'new-publisher-site',
                component: NewSiteReportComponent,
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