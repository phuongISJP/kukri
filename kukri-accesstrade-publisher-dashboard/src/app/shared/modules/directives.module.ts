import { NgModule } from '@angular/core';
import { OnlyAlphabetNumberDirective } from '../directives/only-alphanumeric/only-alphabet-number.directive';
import { WhitespaceValidatorDirective } from '../directives/whitespace-validator/whitespace-validator.directive';
import { TooltipDirective } from '../directives/at-tooltip/at-tooltip.directive';
import { ScrollTabDirective } from '../directives/scroll-tab/scroll-tab.directive';
import { LoadingButtonDirective } from '../directives/loading-button/loading-button.directive';
import { CustomDateRangePickerDirective } from '../directives/custom-daterangepicker/custom-daterangepicker.directive';
import { DraggableScrollDirective } from '../directives/draggable-scroll/draggable-scroll.directive';


@NgModule({
    declarations: [
        OnlyAlphabetNumberDirective,
        WhitespaceValidatorDirective,
        TooltipDirective,
        ScrollTabDirective,
        LoadingButtonDirective,
        CustomDateRangePickerDirective,
        DraggableScrollDirective
    ],
    exports: [
        OnlyAlphabetNumberDirective,
        WhitespaceValidatorDirective,
        TooltipDirective,
        ScrollTabDirective,
        LoadingButtonDirective,
        CustomDateRangePickerDirective,
        DraggableScrollDirective
    ]
})

export class DirectivesModule {
}
