import { NgModule } from '@angular/core';

import {
    ThousandsSeparatorPipe,
    RewardColorPipe,
    RewardDisplayPipe,
    TruncatePipe,
    PricePipe,
    DateMonthYearPipe,
    MonthDayFormatPipe
} from '../pipes';

@NgModule( {
    declarations: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        RewardDisplayPipe,
        TruncatePipe,
        PricePipe,
        DateMonthYearPipe,
        MonthDayFormatPipe
    ],
    exports: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        RewardDisplayPipe,
        TruncatePipe,
        PricePipe,
        DateMonthYearPipe,
        MonthDayFormatPipe
    ]
})

export class PipesModule { }