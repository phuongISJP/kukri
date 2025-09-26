import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'

import { BaseModule, PopupModule } from '../shared/modules';
import { SignUpComponent } from './sign-up.component';
import { CountryService, CryptoService } from '../shared';
import { LanguageSwitchModule } from "../shared/modules/";

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        LanguageSwitchModule,
        PopupModule
    ],
    providers: [CountryService, CryptoService],
    declarations: [SignUpComponent],
    exports: [SignUpComponent]
})

export class SignUpModule { }
