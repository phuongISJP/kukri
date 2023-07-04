import { Routes } from '@angular/router';
import { ConversionReportComponent } from './conversion-report.component';
export const ConversionReportRoutes: Routes = [
    {
        path: 'conversion',
        component: ConversionReportComponent,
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
    }
];
