import { NgModule } from '@angular/core';

import {
    RewardsPipe,
    CurrencyPipe,
    ItemNamesPipe,
    ItemValuesPipe,
    SiteStatusIconClassPipe,
    AffiliationStatusIconClassPipe,
    CampaignFilterPipe,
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
    YearMonthPeriodPipe
} from '../pipes';

@NgModule( {
    declarations: [
        RewardsPipe,
        CurrencyPipe,
        ItemNamesPipe,
        ItemValuesPipe,
        SiteStatusIconClassPipe,
        AffiliationStatusIconClassPipe,
        CampaignFilterPipe,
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
        YearMonthPeriodPipe],

    exports: [
        RewardsPipe,
        CurrencyPipe,
        ItemNamesPipe,
        ItemValuesPipe,
        SiteStatusIconClassPipe,
        AffiliationStatusIconClassPipe,
        CampaignFilterPipe,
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
        YearMonthPeriodPipe]

})

export class PipesModule { }