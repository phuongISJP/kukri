import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ResetPasswordComponent } from './reset-password.component';
import { AuthService } from '../../shared/services';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],
    providers: [AuthService],
    declarations: [ResetPasswordComponent],
    exports: [ResetPasswordComponent]
})

export class ResetPasswordModule { }