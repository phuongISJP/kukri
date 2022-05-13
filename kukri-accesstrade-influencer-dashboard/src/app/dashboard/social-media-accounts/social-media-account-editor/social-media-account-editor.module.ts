import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { AlertModule, BaseModule, MultiCheckboxModule } from "src/app/shared/modules";
import { SocialMediaAccountEditorComponent } from "./social-media-account-editor.component";

@NgModule({
    declarations: [SocialMediaAccountEditorComponent],
    exports: [SocialMediaAccountEditorComponent],
    imports: [
        BaseModule,
        FormsModule,
        MultiCheckboxModule,
        AlertModule
    ]
})
export class SocialMediaAccountEditorModule {
}