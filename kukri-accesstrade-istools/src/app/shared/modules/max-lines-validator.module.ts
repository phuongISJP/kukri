import {NgModule} from '@angular/core';
import {MaxLinesValidatorDirective} from '../directives';

@NgModule({
    declarations: [MaxLinesValidatorDirective],
    exports: [MaxLinesValidatorDirective]
})

export class MaxLinesValidatorModule {
}