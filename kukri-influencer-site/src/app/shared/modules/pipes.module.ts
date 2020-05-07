import { NgModule } from '@angular/core';

import {
    PricePipe,
    UnescapePipe
} from '../pipes';

@NgModule( {
    declarations: [
        PricePipe,
        UnescapePipe
    ],
    exports: [
        PricePipe,
        UnescapePipe
    ]
})

export class PipesModule { }