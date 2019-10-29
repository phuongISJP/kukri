import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';

import { BaseModule, SingleSelectorModule } from '../../../shared/modules';
import { ThirdQuestionComponent } from './third-question.component';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        SingleSelectorModule
    ],
    providers: [],
    declarations: [ThirdQuestionComponent],
    exports: [ThirdQuestionComponent]
})

export class ThirdQuestionModule { }