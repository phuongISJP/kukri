import { Routes } from '@angular/router';
import { PublisherOnboardingEmailComponent } from './publisher-onboarding-email.component';
import { DetailsComponent } from './details/details.component';
import { EditComponent } from './edit/edit.component';

export const PublisherOnboardingEmailRoutes: Routes = [
    {
        path: 'publisher-onboarding-email',
        component: PublisherOnboardingEmailComponent,
        children: [
            {
                path: 'details',
                component: DetailsComponent,
                pathMatch: 'full'
            }, {
                path: 'edit',
                component: EditComponent,
                pathMatch: 'full'
            }
        ]
    }
];