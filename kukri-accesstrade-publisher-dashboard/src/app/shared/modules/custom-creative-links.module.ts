import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common'
import { MatNativeDateModule, MatStepperModule, MatTabsModule } from "@angular/material";
import { ClipModule } from 'ng2-clip';
import { AlertModule } from './alert.module';
import { LoaderModule } from './loader.module';
import { PopupModule } from './popup.module';
import { CreativeLinksModule } from './creative-links.module';
import { CustomCreativeLinksComponent } from "../components";
import { AdvanceCustomCreativeModule, BaseModule } from '../modules';

@NgModule( {
    imports: [
        AlertModule,
        BaseModule,
        ClipModule,
        CommonModule,
        CreativeLinksModule,
        LoaderModule,
        MatNativeDateModule,
        MatStepperModule,
        MatTabsModule,
        PopupModule,
        AdvanceCustomCreativeModule
    ],
    declarations: [ CustomCreativeLinksComponent ],
    exports: [ CustomCreativeLinksComponent ],
    entryComponents: [
        CustomCreativeLinksComponent
    ]
} )
export class CustomCreativeLinksModule {
}