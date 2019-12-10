import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from "@ngx-translate/core";
import { PaginationComponent } from '../components/pagination/pagination.component';

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot()
    ],
    declarations: [PaginationComponent],
    exports: [PaginationComponent],
})

export class PaginationModule { }
