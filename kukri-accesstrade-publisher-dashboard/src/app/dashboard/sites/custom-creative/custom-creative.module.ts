import { NgModule } from '@angular/core';
import {
    BaseModule,
    CustomCreativeFormModule
} from 'src/app/shared/modules';
import { CustomCreativeComponent } from './custom-creative.component';
import { MatProgressBarModule } from '@angular/material';
import { AlertModule } from 'src/app/shared/modules/alert.module';
import { YourCustomListModule } from '../../../shared/modules/your-custom-list.module';
import { NgxLoadingModule } from "ngx-loading";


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
    exports: [CustomCreativeComponent],
    entryComponents: [CustomCreativeComponent]
})

export class CustomCreativeModule { }