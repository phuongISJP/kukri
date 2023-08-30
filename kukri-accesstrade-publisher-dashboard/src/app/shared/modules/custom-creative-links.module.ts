import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common'
import { MatNativeDateModule, MatStepperModule, MatTabsModule } from "@angular/material";
import { ClipModule } from 'ng2-clip';
import { AlertModule } from './alert.module';
import { LoaderModule } from './loader.module';
import { PopupModule } from './popup.module';
import { CustomCreativeLinksComponent } from '../components';
import { CustomCreativeFormModule } from './custom-creative-form.module';
import {BaseModule, CreativeLinksModule, DateRangePickerModule} from '../modules';
import { FormsModule } from "@angular/forms";
import { NgxLoadingModule } from "ngx-loading";
import { YourCustomListModule } from "./your-custom-list.module";


@NgModule( {
    imports: [
        FormsModule,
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
        CustomCreativeFormModule,
        DateRangePickerModule,
        NgxLoadingModule,
        YourCustomListModule
    ],
    declarations: [ CustomCreativeLinksComponent ],
    exports: [ CustomCreativeLinksComponent ],
    entryComponents: [
        CustomCreativeLinksComponent
    ]
} )
export class CustomCreativeLinksModule {
}