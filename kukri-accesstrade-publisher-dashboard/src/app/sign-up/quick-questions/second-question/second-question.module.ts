import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';

import { BaseModule, SingleSelectorModule } from '../../../shared/modules';
import { SecondQuestionComponent } from './second-question.component';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        SingleSelectorModule
    ],
    providers: [],
    declarations: [SecondQuestionComponent],
    exports: [SecondQuestionComponent]
})

export class SecondQuestionModule { }