import { NgModule } from '@angular/core';

import {
    ThousandsSeparatorPipe,
    RewardColorPipe,
    RewarDisplayPipe,
} from '../pipes';

@NgModule( {
    declarations: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        RewarDisplayPipe,
    ],
    exports: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        RewarDisplayPipe,
    ]
})

export class PipesModule { }