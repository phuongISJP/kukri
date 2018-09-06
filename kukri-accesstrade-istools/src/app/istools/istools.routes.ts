import { Route } from '@angular/router';

import { TopRoutes } from './top/top.routes';
import { ReportRoutes } from './report/report.routes'
import { IstoolsComponent } from './istools.component';

export const IstoolsRoutes: Route[] = [
    {
        path: 'istools',
        component: IstoolsComponent,
        children: [
            ...TopRoutes,
            ...ReportRoutes
        ]
    }
];