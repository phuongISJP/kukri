import { NgModule } from "@angular/core";
import { BaseModule} from "src/app/shared/modules";
import { FirstQuestionComponent } from "..";
import { AddAccountQuestionModule } from "./add-account-question/add-account-question.module";
import { EditAccountQuestionModule } from "./edit-account-question/edit-account-question.module";
import { AddMoreAccountModule } from "./add-more-account/add-more-account.module";

@NgModule({
    declarations: [FirstQuestionComponent],
    exports: [FirstQuestionComponent],
    imports: [
        BaseModule,
        AddAccountQuestionModule,
        EditAccountQuestionModule,
        AddMoreAccountModule
    ]
})
export class FirstQuestionModule {
}