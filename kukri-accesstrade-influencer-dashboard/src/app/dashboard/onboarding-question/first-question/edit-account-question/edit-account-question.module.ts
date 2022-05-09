import { NgModule } from "@angular/core";
import { SocialMediaAccountEditorModule } from "src/app/dashboard/social-media-accounts/social-media-account-editor/social-media-account-editor.module";
import { EditAccountQuestionComponent } from "./edit-account-question.component";

@NgModule({
    declarations: [EditAccountQuestionComponent],
    exports: [EditAccountQuestionComponent],
    imports: [
        SocialMediaAccountEditorModule
    ]
})
export class EditAccountQuestionModule {
}