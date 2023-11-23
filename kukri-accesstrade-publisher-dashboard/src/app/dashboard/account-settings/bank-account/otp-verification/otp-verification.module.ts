import {NgModule} from "@angular/core";
import {OtpVerificationComponent} from "./otp-verification.component";
import {CommonModule} from "@angular/common";
import {TranslateModule} from "@ngx-translate/core";
import {BaseModule, PipesModule} from "../../../../shared/modules";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        TranslateModule,
        BaseModule,
        FormsModule,
        PipesModule,
        ReactiveFormsModule
    ],
    declarations: [OtpVerificationComponent],
    exports: [OtpVerificationComponent]
})
export class OtpVerificationModule { }