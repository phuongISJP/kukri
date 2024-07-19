import { NgModule } from '@angular/core';
import { AcceptedUrlsComponent } from '../components';
import { TranslateModule } from "@ngx-translate/core";
import { CommonModule } from "@angular/common";

@NgModule({
    declarations: [AcceptedUrlsComponent],
    imports: [
        TranslateModule,
        CommonModule
    ],
    exports: [AcceptedUrlsComponent]
})
export class AcceptedUrlsModule { }
