import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'
import { ForgotPasswordComponent } from './forgot-password.component';
import { AuthService } from '../../shared/services';
import { LoaderModule } from '../../shared/modules';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LoaderModule,
        CustomFormsModule
    ],
    providers: [AuthService],
    declarations: [ForgotPasswordComponent],
    exports: [ForgotPasswordComponent]
})

export class ForgotPasswordModule { }