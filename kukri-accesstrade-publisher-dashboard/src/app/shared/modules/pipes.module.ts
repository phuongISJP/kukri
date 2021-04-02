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
    DecodeMessagePipe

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
        DecodeMessagePipe],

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
        DecodeMessagePipe]

})

export class PipesModule { }