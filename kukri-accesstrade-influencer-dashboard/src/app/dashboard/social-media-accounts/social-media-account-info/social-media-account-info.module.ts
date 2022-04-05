import { NgModule } from "@angular/core";
import { BaseModule } from "src/app/shared/modules";
import { SocialMediaAccountInfoComponent } from "./social-media-account-info.component";

@NgModule({
    declarations: [SocialMediaAccountInfoComponent],
    exports: [SocialMediaAccountInfoComponent],
    imports: [
        BaseModule
    ]
})
export class SocialMediaAccountInfoModule {
}