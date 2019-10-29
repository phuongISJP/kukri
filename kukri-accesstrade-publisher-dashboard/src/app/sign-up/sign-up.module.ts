import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'

import { BaseModule } from '../shared/modules';
import { ActivateAccountModule } from './activate-account/activate-account.module';
import { SignUpComponent } from './sign-up.component';
import { CountryService } from '../shared/services';
import { LanguageSwitchModule } from "../shared/modules/";
import { QuickQuestionsModule } from './quick-questions/quick-questions.module';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        ActivateAccountModule,
        LanguageSwitchModule,
        QuickQuestionsModule
    ],
    providers: [CountryService],
    declarations: [SignUpComponent],
    exports: [SignUpComponent]
})

export class SignUpModule { }