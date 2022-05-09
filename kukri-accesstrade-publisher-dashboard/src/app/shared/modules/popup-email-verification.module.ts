import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from "@ngx-translate/core";
import { PopupEmailVerificationComponent } from '../components/popup-email-verification/popup-email-verification.component';

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot()
    ],
    declarations: [PopupEmailVerificationComponent],
    exports: [PopupEmailVerificationComponent],
})

export class PopupEmailVerificationModule { }
