import { NgModule } from '@angular/core';

import {
    ThousandsSeparatorPipe,
    RewardColorPipe,
    RewardDisplayPipe,
    TruncatePipe,
    DateMonthYearPipe
} from '../pipes';

@NgModule( {
    declarations: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        RewardDisplayPipe,
        TruncatePipe,
        DateMonthYearPipe
    ],
    exports: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        RewardDisplayPipe,
        TruncatePipe,
        DateMonthYearPipe
    ]
})

export class PipesModule { }