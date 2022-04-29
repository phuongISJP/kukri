import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { BaseModule } from "src/app/shared/modules";
import { SocialMediaAccountInfoComponent } from "./social-media-account-info.component";

@NgModule({
    declarations: [SocialMediaAccountInfoComponent],
    exports: [SocialMediaAccountInfoComponent],
    imports: [
        BaseModule,
        BrowserModule,
        BrowserAnimationsModule
    ]
})
export class SocialMediaAccountInfoModule {
}