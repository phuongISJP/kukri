import { NgModule } from '@angular/core';
import { AtNoticeComponent } from '../components';
import { TranslateModule } from "@ngx-translate/core";
import { CommonModule } from "@angular/common";

@NgModule( {
    imports: [
        TranslateModule,
        CommonModule

    ],
    declarations: [AtNoticeComponent],
    exports: [AtNoticeComponent],
})

export class AtNoticeModule { }
