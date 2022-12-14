import { NgModule } from '@angular/core';

import {
    ThousandsSeparatorPipe,
    RewardColorPipe,
    TruncatePipe,
    PricePipe,
    DateMonthYearPipe,
    MonthDayFormatPipe,
    UnescapePipe,
    RewardBoundaryPipe,
    EmptyValToDashPipe
} from '../pipes';
import { RewardsPipe } from "../pipes/common/rewards.pipe";

@NgModule( {
    declarations: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        TruncatePipe,
        PricePipe,
        DateMonthYearPipe,
        MonthDayFormatPipe,
        UnescapePipe,
        RewardBoundaryPipe,
        RewardsPipe,
        EmptyValToDashPipe
    ],
    exports: [
        ThousandsSeparatorPipe,
        RewardColorPipe,
        TruncatePipe,
        PricePipe,
        DateMonthYearPipe,
        MonthDayFormatPipe,
        UnescapePipe,
        RewardBoundaryPipe,
        RewardsPipe,
        EmptyValToDashPipe
    ]
})

export class PipesModule { }