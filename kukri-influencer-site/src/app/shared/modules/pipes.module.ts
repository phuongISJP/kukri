import { NgModule } from '@angular/core';

import {
    ThousandsSeparatorPipe,
    PricePipe
} from '../pipes';

@NgModule( {
    declarations: [
        ThousandsSeparatorPipe,
        PricePipe
    ],
    exports: [
        ThousandsSeparatorPipe,
        PricePipe
    ]
})

export class PipesModule { }