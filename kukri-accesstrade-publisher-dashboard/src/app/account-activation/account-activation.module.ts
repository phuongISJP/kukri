import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';
import { ResendActivationLinkModule } from './resend-activation-link/resend-activation-link.module';
import { ActivateAccountModule } from './activate-account/activate-account.module';
import { AccountActivationComponent } from './account-activation.component';
import { AuthService } from '../shared/services';
import { BaseModule } from '../shared/modules';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        ResendActivationLinkModule,
        ActivateAccountModule
    ],
    providers: [AuthService],
    declarations: [AccountActivationComponent],
    exports: [AccountActivationComponent]
})

export class AccountActivationModule { }