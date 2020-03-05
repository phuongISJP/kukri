import { NgModule } from '@angular/core';
import { MissingImageResolverDirective } from '../directives';

@NgModule( {
    declarations: [
        MissingImageResolverDirective,
    ],
    exports: [
        MissingImageResolverDirective,
    ]
})

export class DirectivesModule {
}
