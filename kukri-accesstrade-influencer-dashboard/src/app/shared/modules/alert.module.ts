import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertComponent } from '../components';
import { TranslateModule } from "@ngx-translate/core";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot()
    ],
    declarations: [AlertComponent],
    exports: [AlertComponent],
})

export class AlertModule { }
