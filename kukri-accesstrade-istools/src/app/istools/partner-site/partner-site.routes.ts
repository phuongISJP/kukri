import {Routes} from '@angular/router';
import {SerpMonitoringComponent} from './serp-monitoring/serp-monitoring.component';
import {PartnerSiteComponent} from './partner-site.component';

export const PartnerSiteRoutes: Routes = [
    {
        path: 'partner-site',
        component: PartnerSiteComponent,
        children: [
            {
                path: 'serp-monitoring',
                component: SerpMonitoringComponent,
                pathMatch: 'full'
            }
        ]
    }
];
