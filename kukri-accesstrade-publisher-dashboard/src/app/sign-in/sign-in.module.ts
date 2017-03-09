import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { StringService, AuthService } from '../shared/services';
import { ForgotPasswordModule } from './forgot-password/forgot-password.module';
import { ResetPasswordModule } from './reset-password/reset-password.module';
import { SignInComponent } from './sign-in.component';
import { LoaderModule } from '../shared/modules';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        ForgotPasswordModule,
        ResetPasswordModule,
        LoaderModule
    ],
    providers: [StringService, AuthService],
    declarations: [SignInComponent],
    exports: [SignInComponent]
})

export class SignInModule {
    
}