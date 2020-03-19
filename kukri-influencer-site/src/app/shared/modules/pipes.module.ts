import { NgModule } from '@angular/core';

import {
    PricePipe
} from '../pipes';

@NgModule( {
    declarations: [
        PricePipe
    ],
    exports: [
        PricePipe
    ]
})

export class PipesModule { }