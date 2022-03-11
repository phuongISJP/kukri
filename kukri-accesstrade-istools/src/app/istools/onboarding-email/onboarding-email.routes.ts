import { Routes } from '@angular/router';
import { OnboardingEmailComponent } from './onboarding-email.component';
import { DetailsComponent } from './details/details.component';
import { EditComponent } from './edit/edit.component';

export const OnboardingEmailRoutes: Routes = [
    {
        path: ':userType/onboarding-email',
        component: OnboardingEmailComponent,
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