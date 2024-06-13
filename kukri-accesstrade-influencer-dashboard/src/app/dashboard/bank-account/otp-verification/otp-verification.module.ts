import {NgModule} from '@angular/core';
import {OtpVerificationComponent} from './otp-verification.component';
import {AlertModule, PipesModule} from '../../../shared/modules';
import {FormsModule} from '@angular/forms';
import {TranslateModule} from '@ngx-translate/core';
import {CommonModule} from '@angular/common';

@NgModule({
    imports: [
        AlertModule,
        FormsModule,
        TranslateModule,
        CommonModule,
        PipesModule,
    ],
    declarations: [OtpVerificationComponent],
    exports: [OtpVerificationComponent]
})
export class OtpVerificationModule {

}
