import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AffiliateLinkComponent, AffiliateNoticeComponent, AffiliationLinkUrlsComponent } from '../components';
import { TranslateModule } from '@ngx-translate/core';
import { ClipModule } from 'ng2-clip';
import { AlertModule } from './alert.module';
import { RouterModule } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TutorialTooltipModule } from './tutorial-tooltip.module';
import { DirectivesModule } from './directives.module';
import {
    OtherLinkComponent
} from "../components";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        ClipModule,
        AlertModule,
        RouterModule,
        MatTooltipModule,
        TutorialTooltipModule,
        DirectivesModule
    ],
    declarations: [AffiliationLinkUrlsComponent, AffiliateLinkComponent, AffiliateNoticeComponent, OtherLinkComponent],
    exports: [AffiliationLinkUrlsComponent, OtherLinkComponent, AffiliateNoticeComponent, AffiliateLinkComponent],
} )

export class AffiliationLinkUrlsModule {
}
