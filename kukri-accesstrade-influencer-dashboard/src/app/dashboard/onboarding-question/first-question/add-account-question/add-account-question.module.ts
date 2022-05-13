import { NgModule } from "@angular/core";
import { AddAccountModule } from "src/app/dashboard/social-media-accounts/add-account/add-account.module";
import { AddAccountQuestionComponent } from "./add-account-question.component";

@NgModule({
    declarations: [AddAccountQuestionComponent],
    exports: [AddAccountQuestionComponent],
    imports: [
        AddAccountModule
    ]
})
export class AddAccountQuestionModule {
}