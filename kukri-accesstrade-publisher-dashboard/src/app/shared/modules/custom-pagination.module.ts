import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from "@ngx-translate/core";
import { CustomPaginationComponent } from "../components";

@NgModule({
    imports: [
        CommonModule,
        TranslateModule.forRoot()
    ],
    declarations: [CustomPaginationComponent],
    exports: [CustomPaginationComponent],
})

export class CustomPaginationModule { }
