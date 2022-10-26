import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common'
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatNativeDateModule, MatStepperModule, MatTabsModule } from "@angular/material";
import { ClipModule } from 'ng2-clip';
import { TranslateModule } from "@ngx-translate/core";
import { AcceptedUrlFormatModule } from './accepted-url-format.module';
import { AlertModule } from './alert.module';
import { LoaderModule } from './loader.module';
import { PopupModule } from './popup.module';
import { SingleSelectorModule } from './single-selector.module';
import { CreativeLinksModule } from './creative-links.module';
import { CustomCreativeLinksComponent } from "../components";
import { BaseModule } from '../modules';
import { CustomFormsModule } from 'ng2-validation';

@NgModule( {
    imports: [
        AcceptedUrlFormatModule,
        AlertModule,
        BaseModule,
        ClipModule,
        CommonModule,
        CreativeLinksModule,
        FormsModule,
        LoaderModule,
        MatNativeDateModule,
        MatStepperModule,
        MatTabsModule,
        PopupModule,
        ReactiveFormsModule,
        SingleSelectorModule,
        CustomFormsModule
    ],
    declarations: [ CustomCreativeLinksComponent ],
    exports: [ CustomCreativeLinksComponent ],
    entryComponents: [
        CustomCreativeLinksComponent
    ]
} )
export class CustomCreativeLinksModule {
}