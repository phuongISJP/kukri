import { NgModule } from "@angular/core";
import { BaseModule } from "src/app/shared/modules";
import { SocialMediaAccountInfoComponent } from "./social-media-account-info.component";

@NgModule({
    imports: [BaseModule],
    declarations: [SocialMediaAccountInfoComponent],
    exports: [SocialMediaAccountInfoComponent]
})
export class SocialMediaAccountInfoModule {

}