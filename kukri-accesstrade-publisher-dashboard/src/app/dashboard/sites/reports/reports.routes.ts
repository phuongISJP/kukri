import { Routes } from '@angular/router';
import { ReportsComponent } from './reports.component';
import { MonthlyDeviceReportComponent } from './device-report/monthly-device-report.component';
import { DailyDeviceReportComponent } from './device-report/daily-device-report.component';
import { CampaignReportComponent } from './campaign-report/campaign-report.component';
import { CreativeReportComponent } from './creative-report/creative-report.component';
import { DailyCreativeReportComponent } from './creative-report/daily-creative-report.component';
import { DailyReportComponent } from './daily-report/daily-report.component';
import { MonthlyReportComponent } from './monthly-report/monthly-report.component';
import { CustomReportComponent } from './custom-report/custom-report.component';
import { ConversionReportComponent } from './conversion-report/conversion-report.component';
import { NewCustomReportComponent } from './new-custom-report/custom-report.component';
import { NewMonthlyReportComponent } from './new-monthly-report/monthly-report.component';
import { NewDailyReportComponent } from './new-daily-report/daily-report.component';
import { NewDailyDeviceReportComponent } from './device-report/new-daily-device-report/daily-device-report.component';
import { NewConversionReportComponent } from './new-conversion-report/conversion-report.component';
import { NewCampaignReportComponent } from './new-campaign-report/campaign-report.component';
import { NewMonthlyDeviceReportComponent } from "./device-report/new-monthly-device-report/monthly-device-report.component";
import { NewCreativeReportComponent } from './new-creative-report/creative-report.component';
import { NewDailyCreativeReportComponent } from './new-creative-report/daily-creative-report.component';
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
                path: 'new/device/monthly',
                component: NewMonthlyDeviceReportComponent,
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
                path: 'new/device/daily',
                component: NewDailyDeviceReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/device/daily/:month',
                component: NewDailyDeviceReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'creative',
                component: CreativeReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/creative',
                component: NewCreativeReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'creative/daily/:campaignId/:campaignName/:creativeId/:creativeName',
                component: DailyCreativeReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/creative/daily/:campaignId/:campaignName/:creativeId/:creativeName',
                component: NewDailyCreativeReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'campaign',
                component: CampaignReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/campaign',
                component: NewCampaignReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'daily',
                component: DailyReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/daily',
                component: NewDailyReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'monthly',
                component: MonthlyReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/monthly',
                component: NewMonthlyReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'custom',
                component: CustomReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/custom',
                component: NewCustomReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'conversion',
                component: ConversionReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/conversion',
                component: NewConversionReportComponent,
                pathMatch: 'full'
            }
        ]
    }
];
