import { NgModule } from "@angular/core";
import { TextFieldModule } from '@angular/cdk/text-field';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatNativeDateModule, MatStepperModule, MatTabsModule } from "@angular/material";
import { ClipModule } from 'ng2-clip';
import { TranslateModule } from "@ngx-translate/core";
import { AlertModule } from './alert.module';
import { LoaderModule } from './loader.module';
import { PopupModule } from './popup.module';
import { TutorialOverlayModule } from "./tutorial-overlay.module";
import { TutorialTooltipModule } from "./tutorial-tooltip.module";
import { CreativeLinksComponent } from "../components/creative-links/creative-links.component";
import { AffiliationLinkUrlsModule } from "./affiliation-link-urls.module";
import { AtNoticeModule } from "./at-notice.module";

@NgModule( {
    imports: [
        AlertModule,
        ClipModule,
        CommonModule,
        FormsModule,
        LoaderModule,
        MatStepperModule,
        MatTabsModule,
        MatNativeDateModule,
        PopupModule,
        ReactiveFormsModule,
        TextFieldModule,
        TranslateModule.forRoot(),
        TutorialOverlayModule,
        TutorialTooltipModule,
        AffiliationLinkUrlsModule,
        AtNoticeModule,
    ],
    declarations: [ CreativeLinksComponent ],
    exports: [ CreativeLinksComponent ]
} )
export class CreativeLinksModule {
}
