import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoaderModule } from './loader.module';
import { PopupModule } from './popup.module';
import { PaginationModule } from './pagination.module';
import { AlertModule } from './alert.module';
import { TutorialOverlayModule } from './tutorial-overlay.module';
import { TutorialTooltipModule } from './tutorial-tooltip.module';
import { CreativeLinksModule } from './creative-links.module';
import { PopupEmailVerificationModule } from './popup-email-verification.module';
import { PageTitleModule } from './page-title.module';
import { TranslateModule } from "@ngx-translate/core";

@NgModule({
    exports: [
        CommonModule,
        RouterModule,
        LoaderModule,
        PopupModule,
        PaginationModule,
        AlertModule,
        TutorialOverlayModule,
        TutorialTooltipModule,
        CreativeLinksModule,
        PopupEmailVerificationModule,
        PageTitleModule,
        TranslateModule,
    ]
})

export class BaseModule { }
