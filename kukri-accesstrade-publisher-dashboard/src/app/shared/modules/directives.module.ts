import { NgModule } from '@angular/core';
import { OnlyAlphabetNumberDirective, } from '../directives/only-alphanumeric/only-alphabet-number.directive';
import {TooltipDirective} from '../directives/at-tooltip/at-tooltip.directive';

@NgModule( {
    declarations: [OnlyAlphabetNumberDirective, TooltipDirective],
    exports: [
        OnlyAlphabetNumberDirective,
        TooltipDirective
    ]
} )

export class DirectivesModule {
}
