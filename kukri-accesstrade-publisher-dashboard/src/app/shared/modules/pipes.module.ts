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
    DecodeStringPipe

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
        DecodeStringPipe],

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
        DecodeStringPipe]

})

export class PipesModule { }