import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertComponent } from '../components';
import { TranslateModule } from "ng2-translate";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot()
    ],
    declarations: [AlertComponent],
    exports: [AlertComponent],
})

export class AlertModule { }
