import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AffiliationLinkUrlsComponent } from '../components';
import { TranslateModule } from "@ngx-translate/core";
import { ClipModule } from 'ng2-clip';
import { AlertModule } from './alert.module';
import { RouterModule } from '@angular/router';
import { MatTooltipModule } from "@angular/material/tooltip";
import { AffiliateLinkComponent } from "../components/affiliation-link-urls/affiliate-link/affiliate-link.component";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        ClipModule,
        AlertModule,
        RouterModule,
        MatTooltipModule
    ],
    declarations: [AffiliationLinkUrlsComponent, AffiliateLinkComponent],
    exports: [AffiliationLinkUrlsComponent, AffiliateLinkComponent],
})

export class AffiliationLinkUrlsModule { }
