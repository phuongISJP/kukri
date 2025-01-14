import { Routes } from '@angular/router';

import { ConversionReportComponent } from './conversion-report.component';
import { LargeReportGuard } from '../../../../shared/guards/large-report.guard';

export const ConversionReportRoutes: Routes = [
  {
    path: 'conversion',
    component: ConversionReportComponent,
    pathMatch: 'full',
    canDeactivate: [ LargeReportGuard ]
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
