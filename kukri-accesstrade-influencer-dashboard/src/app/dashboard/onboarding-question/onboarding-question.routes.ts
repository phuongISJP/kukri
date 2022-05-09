import { Routes } from "@angular/router";
import { AddAccountQuestionComponent, AddMoreAccountComponent, EditAccountQuestionComponent } from "./first-question";
import { FirstQuestionComponent } from "./first-question/first-question.component";
import { OnboardingQuestionComponent } from "./onboarding-question.component";
import { SecondQuestionComponent } from "./second-question/second-question.component";
import { ThirdQuestionComponent } from "./third-question/third-question.component";

export const OnboardingQuestionRoutes: Routes = [
    {
        path: 'onboarding-question',
        component: OnboardingQuestionComponent,
        children: [
            {
                path: 'first-question',
                component: FirstQuestionComponent,
                children: [
                    {
                        path: 'add-account',
                        component: AddAccountQuestionComponent,
                        pathMatch: 'full'   
                    },
                    {
                        path: 'edit-account/:accountId',
                        component: EditAccountQuestionComponent,
                        pathMatch: 'full'   
                    },
                    {
                        path: 'add-more-account',
                        component: AddMoreAccountComponent,
                        pathMatch: 'full'   
                    }
                ]
            },
            {
                path: 'second-question',
                component: SecondQuestionComponent,
                pathMatch: 'full'   
            },
            {
                path: 'third-question',
                component: ThirdQuestionComponent,
                pathMatch: 'full'   
            }
        ]
    }
];