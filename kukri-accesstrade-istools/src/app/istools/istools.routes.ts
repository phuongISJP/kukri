import { Route } from '@angular/router';

import { ReportRoutes } from './report/report.routes'
import { IstoolsComponent } from './istools.component';
import { GuardService } from '../shared/services/common/guard.service';

export const IstoolsRoutes: Route[] = [
    {
        path: 'istools',
        component: IstoolsComponent,
        children: [
            ...ReportRoutes
        ],
        canActivate:[ GuardService ]
    }
];