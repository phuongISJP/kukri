import { Routes } from '@angular/router';
import { LastestReportComponent } from './lastest-report.component';

export const LastestReportRoutes: Routes = [
    {
        path: '',
        component: LastestReportComponent,
        pathMatch: 'full'
    }
];
