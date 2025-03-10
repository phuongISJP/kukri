import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common'
import { AlertModule } from './alert.module';
import { LoaderModule } from './loader.module';
import { PopupModule } from './popup.module';
import { CustomCreativeLinksComponent } from '../components';
import { CustomCreativeFormModule } from './custom-creative-form.module';
import { BaseModule, CreativeLinksModule, DateRangePickerModule } from '../modules';
import { FormsModule } from "@angular/forms";
import { NgxLoadingModule } from "ngx-loading";
import { YourCustomListModule } from "./your-custom-list.module";
import { MatNativeDateModule } from "@angular/material/core";
import { MatStepperModule } from "@angular/material/stepper";
import { MatTabsModule } from "@angular/material/tabs";


@NgModule( {
    imports: [
        FormsModule,
        AlertModule,
        BaseModule,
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
        YourCustomListModule,
    ],
    declarations: [CustomCreativeLinksComponent],
    exports: [CustomCreativeLinksComponent]
} )
export class CustomCreativeLinksModule {
}
