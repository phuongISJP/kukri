import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AffiliateLinkComponent, AffiliateNoticeComponent, AffiliationLinkUrlsComponent } from '../components';
import { TranslateModule } from '@ngx-translate/core';
import { ClipModule } from 'ng2-clip';
import { AlertModule } from './alert.module';
import { RouterModule } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        ClipModule,
        AlertModule,
        RouterModule,
        MatTooltipModule,
        FormsModule,
        ReactiveFormsModule
    ],
    declarations: [AffiliationLinkUrlsComponent, AffiliateLinkComponent, AffiliateNoticeComponent],
    exports: [AffiliationLinkUrlsComponent, AffiliateLinkComponent, AffiliateNoticeComponent],
} )

export class AffiliationLinkUrlsModule {
}
