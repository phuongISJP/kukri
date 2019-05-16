import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AuthService, StringService } from '../shared/services';
import { ForgotPasswordModule } from './forgot-password/forgot-password.module';
import { ResetPasswordModule } from './reset-password/reset-password.module';
import { SuperSignInModule } from './super-sign-in/super-sign-in.module';
import { SignInComponent } from './sign-in.component';
import { BaseModule, LangSwitchModule } from '../shared/modules';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        ForgotPasswordModule,
        ResetPasswordModule,
        SuperSignInModule,
        LangSwitchModule
    ],
    providers: [StringService, AuthService],
    declarations: [SignInComponent],
    exports: [SignInComponent]
})

export class SignInModule {
    
}