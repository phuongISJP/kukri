import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'

import { BaseModule } from '../shared/modules';
import { ActivateAccountModule } from './activate-account/activate-account.module';
import { SignUpComponent } from './sign-up.component';
import { CountryService } from '../shared/services';
import { LanguageSwitchModule } from "../shared/modules/";

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        ActivateAccountModule,
        LanguageSwitchModule
    ],
    providers: [CountryService],
    declarations: [SignUpComponent],
    exports: [SignUpComponent]
})

export class SignUpModule { }