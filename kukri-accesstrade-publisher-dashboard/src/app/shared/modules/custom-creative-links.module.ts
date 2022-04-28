import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common'
import { TranslateModule } from "@ngx-translate/core";;
import { AlertModule } from './alert.module';
import { ClipModule } from 'ng2-clip';
import { LoaderModule } from './loader.module';
import { TutorialOverlayModule } from "./tutorial-overlay.module";
import { TutorialTooltipModule } from "./tutorial-tooltip.module";
import { PopupModule } from './popup.module';
import { CustomCreativeLinksComponent } from "../components";
import { MatNativeDateModule, MatStepperModule, MatTabsModule } from "@angular/material";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import {TextFieldModule} from '@angular/cdk/text-field';

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        AlertModule,
        ClipModule,
        LoaderModule,
        TutorialOverlayModule,
        TutorialTooltipModule,
        PopupModule,
        MatStepperModule,
        MatTabsModule,
        FormsModule,
        MatNativeDateModule,
        ReactiveFormsModule,
        TextFieldModule
    ],
    declarations: [ CustomCreativeLinksComponent ],
    exports: [ CustomCreativeLinksComponent ],
    entryComponents: [
        CustomCreativeLinksComponent
    ]
} )
export class CustomCreativeLinksModule {
}