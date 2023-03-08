import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertComponent } from '../components';
import { TranslateModule } from "@ngx-translate/core";
import {AlertService} from "../services";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot()
    ],
    providers: [AlertService],
    declarations: [AlertComponent],
    exports: [AlertComponent],
})

export class AlertModule { }
