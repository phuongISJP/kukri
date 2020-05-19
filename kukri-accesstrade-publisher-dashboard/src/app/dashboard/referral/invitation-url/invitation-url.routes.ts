import { Route } from '@angular/router';
import { InvitationUrlComponent } from './invitation-url.component';

export const InvitationUrlRoutes: Route[] = [
    {
        path: 'invitation-url',
        component: InvitationUrlComponent,
        pathMatch: 'full'
    }
];