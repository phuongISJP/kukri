import { NgModule } from '@angular/core';

import {
    ThousandsSeparatorPipe,
    RewardColorPipe,
    RewardDisplayPipe,
} from '../pipes';

@NgModule( {
    declarations: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        RewardDisplayPipe,
    ],
    exports: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        RewardDisplayPipe,
    ]
})

export class PipesModule { }