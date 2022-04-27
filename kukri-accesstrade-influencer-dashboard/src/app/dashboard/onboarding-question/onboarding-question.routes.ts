import { Routes } from "@angular/router";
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
                pathMatch: 'full'   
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