import { NgModule } from "@angular/core";
import { BaseModule, PopupModule} from "src/app/shared/modules";
import { SocialMediaAccountDetailsComponent } from "..";

@NgModule({
    declarations: [SocialMediaAccountDetailsComponent],
    exports: [SocialMediaAccountDetailsComponent],
    imports: [
        BaseModule,
        PopupModule
    ]
})
export class SocialMediaAccountDetailsModule {
}