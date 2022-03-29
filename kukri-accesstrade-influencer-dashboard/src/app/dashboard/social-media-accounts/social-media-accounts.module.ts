import { NgModule } from "@angular/core";
import { AlertModule, BaseModule, MultiCheckboxModule, PopupModule } from "src/app/shared/modules";
import { FormsModule } from "@angular/forms";
import { AddAccountModule } from "./add-account/add-account.module";
import { SocialMediaAccountInfoModule } from "./social-media-account-info/social-media-accoint-info.module";
import { SocialMediaAccountsComponent } from "./social-media-accounts.component";
import { SocialMediaAccountDetailsComponent } from "./social-media-account-details/social-media-account-details.component";
import { SocialMediaAccountEditorComponent } from "./social-media-account-editor/social-media-account-editor.component";

@NgModule({
    imports: [BaseModule,
        FormsModule,
        MultiCheckboxModule,
        AddAccountModule,
        SocialMediaAccountInfoModule,
        PopupModule,
        AlertModule
    ],
    declarations: [SocialMediaAccountsComponent, SocialMediaAccountDetailsComponent, SocialMediaAccountEditorComponent],
    exports: [SocialMediaAccountsComponent, SocialMediaAccountDetailsComponent, SocialMediaAccountEditorComponent]
})
export class SocialMediaAccountsModule{

}