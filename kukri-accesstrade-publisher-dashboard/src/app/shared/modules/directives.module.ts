import {NgModule} from '@angular/core';
import {OnlyAlphabetNumberDirective} from '../directives/only-alphanumeric/only-alphabet-number.directive';
import {WhitespaceValidatorDirective} from '../directives/whitespcae-validator/whitespace-validator.directive';
import {TooltipDirective} from '../directives/at-tooltip/at-tooltip.directive';
import {ScrollTabDirective} from '../directives/scroll-tab/scroll-tab.directive';


@NgModule({
    declarations: [OnlyAlphabetNumberDirective, WhitespaceValidatorDirective, TooltipDirective, ScrollTabDirective],
    exports: [
        OnlyAlphabetNumberDirective,
        WhitespaceValidatorDirective,
        TooltipDirective,
        ScrollTabDirective,
    ]
})

export class DirectivesModule {
}
