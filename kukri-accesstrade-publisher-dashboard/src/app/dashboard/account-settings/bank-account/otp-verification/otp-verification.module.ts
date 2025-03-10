import {NgModule} from "@angular/core";
import {OtpVerificationComponent} from "./otp-verification.component";
import {CommonModule} from "@angular/common";
import {TranslateModule} from "@ngx-translate/core";
import {BaseModule, LoaderModule, PipesModule} from "../../../../shared/modules";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {NgxLoadingModule} from 'ngx-loading';
import {DirectivesModule} from "../../../../shared/modules/directives.module";

@NgModule({
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        BaseModule,
        FormsModule,
        PipesModule,
        ReactiveFormsModule,
        LoaderModule,
        NgxLoadingModule,
        DirectivesModule
    ],
    declarations: [OtpVerificationComponent],
    exports: [OtpVerificationComponent]
})
export class OtpVerificationModule { }
