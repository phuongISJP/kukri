import { NgModule } from '@angular/core';
import {
    BaseModule,
    CustomCreativeFormModule
} from '../../../shared/modules';
import { CustomCreativeComponent } from './custom-creative.component';
import { AlertModule } from '../../../shared/modules/alert.module';
import { YourCustomListModule } from '../../../shared/modules/your-custom-list.module';
import { NgxLoadingModule } from "ngx-loading";
import { MatProgressBarModule } from "@angular/material/progress-bar";


@NgModule({
    imports: [
        BaseModule,
        CustomCreativeFormModule,
        MatProgressBarModule,
        AlertModule,
        YourCustomListModule,
        NgxLoadingModule
    ],
    declarations: [CustomCreativeComponent],
    exports: [CustomCreativeComponent]
})

export class CustomCreativeModule { }
