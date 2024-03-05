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
    SanitizeHtmlPipe,
    MinuteSecondPipe
} from '../pipes';
import { RewardsPipe } from '../pipes';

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
        SanitizeHtmlPipe,
        MinuteSecondPipe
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
        SanitizeHtmlPipe,
        MinuteSecondPipe
    ]
})

export class PipesModule { }
