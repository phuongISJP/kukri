import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AcceptedUrlFormatComponent } from '../components';
import { TranslateModule } from "@ngx-translate/core";
import { AlertModule } from './alert.module';

@NgModule( {
    imports: [
        AlertModule,
        CommonModule,
        TranslateModule.forRoot(),
    ],
    declarations: [AcceptedUrlFormatComponent],
    exports: [AcceptedUrlFormatComponent],
})

export class AcceptedUrlFormatModule { }
