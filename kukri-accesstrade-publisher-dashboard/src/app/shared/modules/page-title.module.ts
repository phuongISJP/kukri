import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from "@ngx-translate/core";
import { PaginationComponent } from '../components/pagination/pagination.component';
import { PageTitleComponent } from "../components";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot()
    ],
    declarations: [PageTitleComponent],
    exports: [PageTitleComponent],
})

export class PageTitleModule { }
