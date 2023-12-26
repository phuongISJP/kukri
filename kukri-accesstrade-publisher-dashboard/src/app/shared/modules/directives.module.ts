import { NgModule } from '@angular/core';
import {OnlyAlphabetNumberDirective} from '../directives/only-alphanumeric/only-alphabet-number.directive';
import {WhitespaceValidatorDirective} from '../directives/whitespcae-validator/whitespace-validator.directive';


@NgModule( {
    declarations: [OnlyAlphabetNumberDirective, WhitespaceValidatorDirective],
    exports: [
        OnlyAlphabetNumberDirective,
        WhitespaceValidatorDirective
    ]
} )

export class DirectivesModule {
}
