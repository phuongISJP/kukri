import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';
import { ForgotPasswordComponent } from './forgot-password.component';
import { AuthService } from '../../shared';
import {BaseModule, SingleSelectorModule} from '../../shared/modules';
import { AtNoticeModule } from "../../shared/modules/at-notice.module";

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        SingleSelectorModule,
        AtNoticeModule
    ],
    providers: [AuthService],
    declarations: [ForgotPasswordComponent],
    exports: [ForgotPasswordComponent]
})

export class ForgotPasswordModule { }
