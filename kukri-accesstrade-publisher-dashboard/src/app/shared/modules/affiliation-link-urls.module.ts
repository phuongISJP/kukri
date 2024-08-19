import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    AffiliateLinkComponent,
    AffiliationLinkUrlsComponent,
    OtherLinkComponent
} from '../components';
import { TranslateModule } from '@ngx-translate/core';
import { ClipModule } from 'ng2-clip';
import { AlertModule } from './alert.module';
import { RouterModule } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TutorialTooltipModule } from './tutorial-tooltip.module';
import { DirectivesModule } from './directives.module';
import { AtNoticeModule } from "./at-notice.module";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        ClipModule,
        AlertModule,
        RouterModule,
        MatTooltipModule,
        TutorialTooltipModule,
        DirectivesModule,
        AtNoticeModule,
        MatTooltipModule,
        FormsModule,
        ReactiveFormsModule
    ],
    declarations: [AffiliationLinkUrlsComponent, AffiliateLinkComponent, OtherLinkComponent],
    exports: [AffiliationLinkUrlsComponent, OtherLinkComponent, AffiliateLinkComponent],
} )

export class AffiliationLinkUrlsModule {
}
