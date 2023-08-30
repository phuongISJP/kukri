import {NgModule} from '@angular/core';
import {NumberValidatorDirective} from '../directives'

@NgModule( {
    declarations: [NumberValidatorDirective],
    exports: [NumberValidatorDirective]
})

export class NumberValidatorModule { }