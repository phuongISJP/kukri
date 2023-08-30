import {NgModule} from '@angular/core';
import {UniqueValueValidatorDirective} from "../directives/unique-value-validator.directive";

@NgModule( {
    declarations: [UniqueValueValidatorDirective],
    exports: [UniqueValueValidatorDirective]
})

export class UniqueValueValidatorModule { }