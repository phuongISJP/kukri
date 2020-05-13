import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule, MultilineNumberValidatorModule, MultiSelectorModule, SingleAutocompleteModule } from '../../../shared/modules';
import { RegisterWithClickIdComponent } from './register-with-click-id.component';
@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        MultilineNumberValidatorModule,
        MultiSelectorModule,
        SingleAutocompleteModule],
    providers: [],
    declarations: [RegisterWithClickIdComponent]
} )

export class RegisterWithClickIdModule { }