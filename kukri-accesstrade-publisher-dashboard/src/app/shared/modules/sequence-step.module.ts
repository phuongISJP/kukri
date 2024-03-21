import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import {SequenceStepComponent} from '../components';
import {RouterModule} from "@angular/router";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        RouterModule
    ],
    declarations: [SequenceStepComponent],
    exports: [SequenceStepComponent],
})

export class SequenceStepModule { }
