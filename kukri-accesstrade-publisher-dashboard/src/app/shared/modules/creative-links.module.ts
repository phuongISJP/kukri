import { NgModule } from "@angular/core";
import { TextFieldModule } from '@angular/cdk/text-field';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from "@ngx-translate/core";
import { AlertModule } from './alert.module';
import { LoaderModule } from './loader.module';
import { PopupModule } from './popup.module';
import { TutorialOverlayModule } from "./tutorial-overlay.module";
import { TutorialTooltipModule } from "./tutorial-tooltip.module";
import { CreativeLinksComponent } from "../components";
import { AffiliationLinkUrlsModule } from "./affiliation-link-urls.module";
import { AtNoticeModule } from "./at-notice.module";
import { MatStepperModule } from "@angular/material/stepper";
import { MatTabsModule } from "@angular/material/tabs";
import { MatNativeDateModule } from "@angular/material/core";

@NgModule( {
    imports: [
        AlertModule,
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
