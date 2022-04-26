import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common'
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatNativeDateModule, MatStepperModule, MatTabsModule } from "@angular/material";
import { ClipModule } from 'ng2-clip';
import { TranslateModule } from "@ngx-translate/core";;
import { AcceptedUrlFormatModule } from './accepted-url-format.module';
import { AlertModule } from './alert.module';
import { LoaderModule } from './loader.module';
import { PopupModule } from './popup.module';
import { SingleSelectorModule } from './single-selector.module';
import { CustomCreativeLinksModule } from './custom-creative-links.module';
import { CreativeCustomLinksComponent } from "../components";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        AlertModule,
        ClipModule,
        LoaderModule,
        LoaderModule,
        PopupModule,
        MatStepperModule,
        MatTabsModule,
        FormsModule,
        MatNativeDateModule,
        ReactiveFormsModule,
        SingleSelectorModule,
        CustomCreativeLinksModule,
        AcceptedUrlFormatModule
    ],
    declarations: [ CreativeCustomLinksComponent ],
    exports: [ CreativeCustomLinksComponent ],
    entryComponents: [
        CreativeCustomLinksComponent
    ]
} )
export class CreativeCustomLinksModule {
}