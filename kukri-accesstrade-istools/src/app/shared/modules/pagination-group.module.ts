import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TranslateModule} from "@ngx-translate/core";
import {PaginationGroupComponent} from "../components";
import {PaginationModule} from "./pagination.module";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        PaginationModule
    ],
    declarations: [PaginationGroupComponent],
    exports: [PaginationGroupComponent],
})

export class PaginationGroupModule { }
