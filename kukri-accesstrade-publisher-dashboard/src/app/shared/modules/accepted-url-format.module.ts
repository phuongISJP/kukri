import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AcceptedUrlFormatComponent } from '../components';
import { TranslateModule } from "@ngx-translate/core";
import { ClipModule } from 'ng2-clip';
import { AlertModule } from './alert.module';

@NgModule( {
    imports: [
        AlertModule,
        ClipModule,
        CommonModule,
        TranslateModule.forRoot(),
    ],
    declarations: [AcceptedUrlFormatComponent],
    exports: [AcceptedUrlFormatComponent],
})

export class AcceptedUrlFormatModule { }
