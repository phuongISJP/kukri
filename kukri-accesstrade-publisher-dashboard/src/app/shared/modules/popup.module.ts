import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PopupComponent } from '../components';
import { TranslateModule } from "@ngx-translate/core";
import { TutorialOverlayModule } from "./tutorial-overlay.module";
import { TutorialTooltipModule } from "./tutorial-tooltip.module";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        TutorialOverlayModule,
        TutorialTooltipModule
    ],
    declarations: [PopupComponent],
    exports: [PopupComponent],
})

export class PopupModule { }
