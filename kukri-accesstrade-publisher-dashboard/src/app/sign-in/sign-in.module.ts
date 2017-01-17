import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ForgotPasswordModule } from './forgot-password/forgot-password.module';
import { SignInComponent } from './sign-in.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        ForgotPasswordModule
    ],
    declarations: [SignInComponent],
    exports: [SignInComponent]
})

export class SignInModule { }