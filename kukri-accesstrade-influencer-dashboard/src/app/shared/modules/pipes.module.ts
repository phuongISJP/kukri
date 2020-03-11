import { NgModule } from '@angular/core';

import {
    ThousandsSeparatorPipe,
    RewardColorPipe,
    RewardDisplayPipe,
    TruncatePipe
} from '../pipes';

@NgModule( {
    declarations: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        RewardDisplayPipe,
        TruncatePipe
    ],
    exports: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        RewardDisplayPipe,
        TruncatePipe
    ]
})

export class PipesModule { }