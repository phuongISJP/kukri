import { NgModule } from '@angular/core';

import {
    ThousandsSeparatorPipe,
    PricePipe,
    TruncatePipe,
} from '../pipes';

@NgModule( {
    declarations: [
        ThousandsSeparatorPipe,
        PricePipe,
        TruncatePipe,
    ],
    exports: [
        ThousandsSeparatorPipe,
        PricePipe,
        TruncatePipe,
    ]
})

export class PipesModule { }