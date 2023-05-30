import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AffiliationLinkUrlsComponent } from '../components';
import { TranslateModule } from "@ngx-translate/core";
import { ClipModule } from 'ng2-clip';
import { AlertModule } from './alert.module';
import { RouterModule } from '@angular/router';
import { MatTooltipModule } from "@angular/material/tooltip";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        ClipModule,
        AlertModule,
        RouterModule,
        MatTooltipModule
    ],
    declarations: [AffiliationLinkUrlsComponent],
    exports: [AffiliationLinkUrlsComponent],
})

export class AffiliationLinkUrlsModule { }
