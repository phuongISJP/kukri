import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PopupComponent } from '../components';
import { TranslateModule } from "@ngx-translate/core";
import { TutorialOverlayModule } from "./tutorial-overlay.module";
import { TutorialTooltipModule } from "./tutorial-tooltip.module";
import { Angular2PromiseButtonModule } from 'angular2-promise-buttons';

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        TutorialOverlayModule,
        TutorialTooltipModule,
        Angular2PromiseButtonModule.forRoot()
    ],
    declarations: [PopupComponent],
    exports: [PopupComponent],
})

export class PopupModule { }
