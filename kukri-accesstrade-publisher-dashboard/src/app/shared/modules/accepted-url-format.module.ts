import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AcceptedUrlFormatComponent } from '../components';
import { TranslateModule } from "@ngx-translate/core";
import { ClipModule } from 'ng2-clip';

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        ClipModule
    ],
    declarations: [AcceptedUrlFormatComponent],
    exports: [AcceptedUrlFormatComponent],
})

export class AcceptedUrlFormatModule { }
