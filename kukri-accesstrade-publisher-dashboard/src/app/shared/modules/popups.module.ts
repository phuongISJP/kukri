import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PopupComponent } from '../components';
import { TranslateModule } from "ng2-translate";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot()
    ],
    declarations: [PopupComponent],
    exports: [PopupComponent],
})

export class PopupModule { }