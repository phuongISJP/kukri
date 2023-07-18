import { NgModule } from '@angular/core';
import { OnlyAlphabetNumberDirective } from '../directives/only-alphabet-numberic/only-alphabet-number.directive';

@NgModule({
    declarations: [OnlyAlphabetNumberDirective],
    exports: [
        OnlyAlphabetNumberDirective
    ]
})

export class DirectivesModule { }