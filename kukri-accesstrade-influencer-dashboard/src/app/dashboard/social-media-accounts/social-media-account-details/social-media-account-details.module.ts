import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { BaseModule, PopupModule} from "src/app/shared/modules";
import { SocialMediaAccountDetailsComponent } from "..";

@NgModule({
    declarations: [SocialMediaAccountDetailsComponent],
    exports: [SocialMediaAccountDetailsComponent],
    imports: [
        BaseModule,
        PopupModule,
        BrowserModule,
        BrowserAnimationsModule
    ]
})
export class SocialMediaAccountDetailsModule {
}