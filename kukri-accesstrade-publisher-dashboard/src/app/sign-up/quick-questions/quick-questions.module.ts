import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';

import { BaseModule } from '../../shared/modules';
import { QuickQuestionsComponent } from './quick-questions.component';
import { FirstQuestionModule } from './first-question/first-question.module';
import { SecondQuestionModule } from './second-question/second-question.module';
import { ThirdQuestionModule } from './third-question/third-question.module';
import { FourthQuestionModule } from './fourth-question/fourth-question.module';

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        FirstQuestionModule,
        SecondQuestionModule,
        ThirdQuestionModule,
        FourthQuestionModule
    ],
    providers: [],
    declarations: [QuickQuestionsComponent],
    exports: [QuickQuestionsComponent]
})

export class QuickQuestionsModule { }