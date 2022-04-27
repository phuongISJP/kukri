import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { BaseModule } from "src/app/shared/modules";
import { FirstQuestionModule } from "./first-question/first-question.module";
import { OnboardingQuestionComponent } from "./onboarding-question.component";
import { SecondQuestionModule } from "./second-question/second-question.module";
import { ThirdQuestionModule } from "./third-question/third-question.module";

@NgModule({
    imports: [
        BaseModule,
        RouterModule,
        FirstQuestionModule,
        SecondQuestionModule,
        ThirdQuestionModule
    ],
    declarations: [OnboardingQuestionComponent],
    exports: [OnboardingQuestionComponent]
})
export class OnboardingQuestionModule{

}