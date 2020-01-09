import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';

import { BaseModule, SingleSelectorModule } from '../../../shared/modules';
import { FourthQuestionComponent } from './fourth-question.component';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        SingleSelectorModule
    ],
    providers: [],
    declarations: [FourthQuestionComponent],
    exports: [FourthQuestionComponent]
})

export class FourthQuestionModule { }