import { NgModule } from '@angular/core';
import {
    BaseModule,
    CustomCreativeFormModule
} from 'src/app/shared/modules';
import { CustomCreativeComponent } from './custom-creative.component';
import { MatProgressBarModule } from '@angular/material';
import { AlertModule } from 'src/app/shared/modules/alert.module';


@NgModule({
    imports: [
        BaseModule,
        CustomCreativeFormModule,
        MatProgressBarModule,
        AlertModule
    ],
    declarations: [CustomCreativeComponent],
    exports: [CustomCreativeComponent],
    entryComponents: [CustomCreativeComponent]
})

export class CustomCreativeModule { }