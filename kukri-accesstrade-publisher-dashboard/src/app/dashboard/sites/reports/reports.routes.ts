import { Routes } from '@angular/router';
import { ReportsComponent } from './reports.component';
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
                path: 'new/device/monthly',
                component: NewMonthlyDeviceReportComponent,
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
                path: 'new/creative',
                component: NewCreativeReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/creative/daily/:campaignId/:campaignName/:creativeId/:creativeName',
                component: NewDailyCreativeReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/campaign',
                component: NewCampaignReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/daily',
                component: NewDailyReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/monthly',
                component: NewMonthlyReportComponent,
                pathMatch: 'full'
            },
            {
                path: 'new/custom',
                component: NewCustomReportComponent,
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
