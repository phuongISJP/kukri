import { NgModule } from '@angular/core';
import { MissingImageResolverDirective } from '../directives';
import { AutoFocus } from '../directives/autofocus.directive';

@NgModule({
    declarations: [
        MissingImageResolverDirective,
        AutoFocus
    ],
    exports: [
        MissingImageResolverDirective,
        AutoFocus
    ]
})

export class DirectivesModule {
}
