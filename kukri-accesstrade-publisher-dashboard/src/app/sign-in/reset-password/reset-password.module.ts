import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ResetPasswordComponent } from './reset-password.component';
import { AuthService } from '../../shared/services';
import { BaseModule } from '../../shared/modules';

@NgModule({
    imports: [
        BaseModule,
        FormsModule
    ],
    providers: [AuthService],
    declarations: [ResetPasswordComponent],
    exports: [ResetPasswordComponent]
})

export class ResetPasswordModule { }