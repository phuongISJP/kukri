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
    EmptyValToDashPipe,
    ItemNamesPipe,
    CategoryRewardsPipe,
    SanitizeHtmlPipe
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
        EmptyValToDashPipe,
        ItemNamesPipe,
        CategoryRewardsPipe,
        SanitizeHtmlPipe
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
        EmptyValToDashPipe,
        ItemNamesPipe,
        CategoryRewardsPipe,
        SanitizeHtmlPipe
    ]
})

export class PipesModule { }