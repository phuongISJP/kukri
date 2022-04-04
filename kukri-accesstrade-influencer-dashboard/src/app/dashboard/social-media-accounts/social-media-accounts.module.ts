import { NgModule } from "@angular/core";
import { SocialMediaAccountsComponent } from "./social-media-accounts.component";
import { AddAccountModule } from "./add-account/add-account.module";
import { RouterModule } from "@angular/router";
import { SocialMediaAccountDetailsModule } from "./social-media-account-details/social-media-account-details.module";
import { SocialMediaAccountEditorModule } from "./social-media-account-editor/social-media-account-editor.module";
import { SocialMediaAccountInfoModule } from "./social-media-account-info/social-media-account-info.module";
import { BaseModule } from "src/app/shared/modules";

@NgModule({
    imports: [
        BaseModule,
        RouterModule,
        SocialMediaAccountInfoModule,
        AddAccountModule,
        SocialMediaAccountDetailsModule,
        SocialMediaAccountEditorModule
    ],
    declarations: [SocialMediaAccountsComponent],
    exports: [SocialMediaAccountsComponent]
})
export class SocialMediaAccountsModule{

}