import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from "@ngx-translate/core";
import { PopupEmailVerifyComponent } from '../components/popup-email-verify/popup-email-verify.component';

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot()
    ],
    declarations: [PopupEmailVerifyComponent],
    exports: [PopupEmailVerifyComponent],
})

export class PopupEmailVerifyModule { }
