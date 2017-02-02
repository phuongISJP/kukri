import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { StringService, AuthService } from '../shared/services';
import { ForgotPasswordModule } from './forgot-password/forgot-password.module';
import { SignInComponent } from './sign-in.component';
import { LoadingComponent } from '../shared/components';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        ForgotPasswordModule
    ],
    providers: [StringService, AuthService],
    declarations: [SignInComponent, LoadingComponent],
    exports: [SignInComponent]
})

export class SignInModule {
    
}