import { NgModule } from '@angular/core';

import {
    RewardsPipe,
    CurrencyPipe,
    ItemNamesPipe,
    ItemValuesPipe,
    SiteStatusIconClassPipe,
    AffiliationStatusIconClassPipe,
    CheckboxFilterPipe,
    CheckboxNamesPipe,
    CampaignSelectedPipe,
    CertificateApprovalStatusIconClassPipe,
    PaymentStatusIconClassPipe,
    ThousandsSeparatorPipe,
    ConversionStatusIconClassPipe,
    SubIdErrorMessagesPipe,
    SafeHtmlPipe,
    DecodeStringPipe,
    UnescapePipe,
    CustomDatePipe,
    TruncatePipe,
    HighestRewardSummariesPipe,
    YearMonthPeriodPipe,
    CategoryRewardsPipe, CurlyCracketPipe, TimelineTransformPipe
} from '../pipes';

@NgModule( {
    declarations: [
        RewardsPipe,
        CurrencyPipe,
        ItemNamesPipe,
        ItemValuesPipe,
        SiteStatusIconClassPipe,
        AffiliationStatusIconClassPipe,
        CheckboxFilterPipe,
        CheckboxNamesPipe,
        CampaignSelectedPipe,
        CertificateApprovalStatusIconClassPipe,
        PaymentStatusIconClassPipe,
        ThousandsSeparatorPipe,
        ConversionStatusIconClassPipe,
        SubIdErrorMessagesPipe,
        SafeHtmlPipe,
        DecodeStringPipe,
        UnescapePipe,
        CustomDatePipe,
        TruncatePipe,
        HighestRewardSummariesPipe,
        YearMonthPeriodPipe,
        CategoryRewardsPipe,
        CurlyCracketPipe,
        TimelineTransformPipe
    ],

    exports: [
        RewardsPipe,
        CurrencyPipe,
        ItemNamesPipe,
        ItemValuesPipe,
        SiteStatusIconClassPipe,
        AffiliationStatusIconClassPipe,
        CheckboxFilterPipe,
        CheckboxNamesPipe,
        CampaignSelectedPipe,
        CertificateApprovalStatusIconClassPipe,
        PaymentStatusIconClassPipe,
        ThousandsSeparatorPipe,
        ConversionStatusIconClassPipe,
        SubIdErrorMessagesPipe,
        SafeHtmlPipe,
        DecodeStringPipe,
        UnescapePipe,
        CustomDatePipe,
        TruncatePipe,
        HighestRewardSummariesPipe,
        YearMonthPeriodPipe,
        CategoryRewardsPipe,
        CurlyCracketPipe,
        TimelineTransformPipe
    ]
})

export class PipesModule { }
