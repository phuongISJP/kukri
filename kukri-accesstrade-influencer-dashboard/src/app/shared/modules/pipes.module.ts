import { NgModule } from '@angular/core';

import {
    ThousandsSeparatorPipe,
    RewardColorPipe,
    TruncatePipe,
    PricePipe,
    DateMonthYearPipe,
    MonthDayFormatPipe,
    UnescapePipe,
    RewardBoundaryPipe
} from '../pipes';

@NgModule( {
    declarations: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        TruncatePipe,
        PricePipe,
        DateMonthYearPipe,
        MonthDayFormatPipe,
        UnescapePipe,
        RewardBoundaryPipe
    ],
    exports: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        TruncatePipe,
        PricePipe,
        DateMonthYearPipe,
        MonthDayFormatPipe,
        UnescapePipe,
        RewardBoundaryPipe
    ]
})

export class PipesModule { }