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
    ItemNamesPipe,
    CategoryRewardsPipe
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
        ItemNamesPipe,
        CategoryRewardsPipe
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
        ItemNamesPipe,
        CategoryRewardsPipe
    ]
})

export class PipesModule { }