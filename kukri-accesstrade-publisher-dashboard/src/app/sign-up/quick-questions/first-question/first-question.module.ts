import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';

import { BaseModule } from '../../../shared/modules';
import { FirstQuestionComponent } from './first-question.component';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule
    ],
    providers: [],
    declarations: [FirstQuestionComponent],
    exports: [FirstQuestionComponent]
})

export class FirstQuestionModule { }