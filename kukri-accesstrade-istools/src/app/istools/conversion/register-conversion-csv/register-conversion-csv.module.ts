import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import {
  BaseModule,
  MultilineNumberValidatorModule,
  MultiSelectorModule,
  SingleAutocompleteModule,
} from "../../../shared/modules";
import { RegisterConversionCsvComponent } from "./register-conversion-csv.component";
@NgModule({
  imports: [
    BaseModule,
    FormsModule,
    MultilineNumberValidatorModule,
    MultiSelectorModule,
    SingleAutocompleteModule,
  ],
  providers: [],
  declarations: [RegisterConversionCsvComponent],
})
export class RegisterConversionCsvModule {}
