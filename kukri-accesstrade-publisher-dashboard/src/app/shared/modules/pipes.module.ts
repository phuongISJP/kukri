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
    PaymentStatusIconClassPipe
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
        PaymentStatusIconClassPipe],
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
        PaymentStatusIconClassPipe]
})

export class PipesModule { }