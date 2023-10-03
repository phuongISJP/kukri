import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'
import { ForgotPasswordComponent } from './forgot-password.component';
import { AuthService } from '../../shared/services';
import {BaseModule, SingleSelectorModule} from '../../shared/modules';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        SingleSelectorModule
    ],
    providers: [AuthService],
    declarations: [ForgotPasswordComponent],
    exports: [ForgotPasswordComponent]
})

export class ForgotPasswordModule { }
