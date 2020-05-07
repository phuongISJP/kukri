import { NgModule } from '@angular/core';

import {
    ThousandsSeparatorPipe,
    RewardColorPipe,
    TruncatePipe,
    PricePipe,
    DateMonthYearPipe,
    MonthDayFormatPipe,
    UnescapePipe,
} from '../pipes';

@NgModule( {
    declarations: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        TruncatePipe,
        PricePipe,
        DateMonthYearPipe,
        MonthDayFormatPipe,
        UnescapePipe
    ],
    exports: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        TruncatePipe,
        PricePipe,
        DateMonthYearPipe,
        MonthDayFormatPipe,
        UnescapePipe
    ]
})

export class PipesModule { }