import { NgModule } from '@angular/core';

import {
    ThousandsSeparatorPipe,
    RewardColorPipe,
    RewardDisplayPipe,
    TruncatePipe,
    PricePipe,
    DateMonthYearPipe,
    DateMonthDayPipe
} from '../pipes';

@NgModule( {
    declarations: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        RewardDisplayPipe,
        TruncatePipe,
        PricePipe,
        DateMonthYearPipe,
        DateMonthDayPipe
    ],
    exports: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        RewardDisplayPipe,
        TruncatePipe,
        PricePipe,
        DateMonthYearPipe,
        DateMonthDayPipe
    ]
})

export class PipesModule { }