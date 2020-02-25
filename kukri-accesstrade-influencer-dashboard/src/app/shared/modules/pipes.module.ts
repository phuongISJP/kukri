import { NgModule } from '@angular/core';

import {
    ThousandsSeparatorPipe,
    TruncatePipe,
} from '../pipes';

@NgModule( {
    declarations: [
        ThousandsSeparatorPipe,
        TruncatePipe,
    ],
    exports: [
        ThousandsSeparatorPipe,
        TruncatePipe,
    ]
})

export class PipesModule { }