import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PageTitleComponent } from '../components';
import { TranslateModule } from "@ngx-translate/core";

@NgModule( {
    imports: [
        CommonModule,
        CommonModule,
        TranslateModule.forRoot()
    ],
    declarations: [ PageTitleComponent ],
    exports: [ PageTitleComponent ]
} )

export class PageTitleModule { }