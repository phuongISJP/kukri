import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'
import { ResendActivationLinkComponent } from './resend-activation-link.component';
import { AuthService } from '../../shared/services';
import { BaseModule } from '../../shared/modules';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule
    ],
    providers: [AuthService],
    declarations: [ResendActivationLinkComponent],
    exports: [ResendActivationLinkComponent]
})

export class ResendActivationLinkModule { }