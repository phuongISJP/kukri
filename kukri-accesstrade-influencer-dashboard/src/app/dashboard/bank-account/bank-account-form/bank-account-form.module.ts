import { NgModule } from "@angular/core";
import { FormsModule} from "@angular/forms";
import { AlertModule, BaseModule } from "src/app/shared/modules";
import { SingleSelectorModule } from "src/app/shared/modules/single-selector.module";
import { BankAccountFormComponent } from "./bank-account-form.component";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        AlertModule,
        SingleSelectorModule
    ],
    declarations: [BankAccountFormComponent],
    exports: [BankAccountFormComponent]
})

export class BankAccountFormModule { }