import { NgModule } from '@angular/core';
import { RewardsPipe, CurrencyPipe, ItemNamesPipe, SiteStatusIconClassPipe, CampaignFilterPipe, CertificateApprovalStatusIconClassPipe } from '../pipes';

@NgModule( {
    declarations: [RewardsPipe, CurrencyPipe, ItemNamesPipe, SiteStatusIconClassPipe, CampaignFilterPipe, CertificateApprovalStatusIconClassPipe],
    exports: [RewardsPipe, CurrencyPipe, ItemNamesPipe, SiteStatusIconClassPipe, CampaignFilterPipe, CertificateApprovalStatusIconClassPipe]
})

export class PipesModule { }