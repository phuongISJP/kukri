import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AuthService, StringService } from '../shared';
import { ForgotPasswordModule } from './forgot-password/forgot-password.module';
import { ResetPasswordModule } from './reset-password/reset-password.module';
import { SuperSignInModule } from './super-sign-in/super-sign-in.module';
import { SignInComponent } from './sign-in.component';
import {
    BaseModule,
    LanguageSwitchModule,
    PopupModule,
    SingleSelectorModule
} from '../shared/modules';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        ForgotPasswordModule,
        ResetPasswordModule,
        SuperSignInModule,
        LanguageSwitchModule,
        PopupModule,
        SingleSelectorModule
    ],
    providers: [StringService, AuthService],
    declarations: [SignInComponent],
    exports: [SignInComponent]
})

export class SignInModule {
    
}
