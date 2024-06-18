import { Routes } from '@angular/router';
import { NotificationListingComponent } from './notification-listing.component';

export const NotificationListingRoutes: Routes = [
    {
        path: 'notifications',
        component: NotificationListingComponent,
        pathMatch: 'full'
    }
];

