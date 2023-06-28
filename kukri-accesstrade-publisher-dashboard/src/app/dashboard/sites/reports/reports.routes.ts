import { Routes } from '@angular/router';
import { ReportsComponent } from './reports.component';
import { CustomReportComponent } from './custom-report/custom-report.component';
import { MonthlyReportComponent } from './monthly-report/monthly-report.component';
import { DailyReportComponent } from './daily-report/daily-report.component';
import { DailyDeviceReportComponent } from './device-report/daily-device-report/daily-device-report.component';
import { ConversionReportComponent } from './conversion-report/conversion-report.component';
import { CampaignReportComponent } from './campaign-report/campaign-report.component';
import { MonthlyDeviceReportComponent } from "./device-report/monthly-device-report/monthly-device-report.component";
import { CreativeReportComponent } from './creative-report/creative-report.component';
import { DailyCreativeReportComponent } from './creative-report/daily-creative-report.component';
import { SubIdReportComponent } from './sub-id-report/sub-id-report.component';
import { ConversionReportRoutes } from './conversion-report/conversion-report.routes';
import { CampaignSummaryComponent } from './conversion-report/campaign-summary/campaign-summary.component';
export const ReportsRoutes: Routes = [
    {
        path: 'reports',
        component: ReportsComponent,
        children: [
            {
                path: '',
                redirectTo: 'new',
                pathMatch: 'full'
            },
            {
                path: 'device/monthly',
                component: MonthlyDeviceReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'device/daily',
                component: DailyDeviceReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'device/daily/:month',
                component: DailyDeviceReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'creative',
                component: CreativeReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'creative/daily/:campaignId/:campaignName/:creativeId/:creativeName',
                component: DailyCreativeReportComponent,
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
                path: 'monthly',
                component: MonthlyReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'custom',
                component: CustomReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'conversion/:invoiceNumber/:paymentDate',
                component: ConversionReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'conversion/:target',
                component: ConversionReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'sub-id',
                component: SubIdReportComponent,
                pathMatch: 'full'
            },
            ...ConversionReportRoutes
        ]
    }
];
