import { CampaignClosureModule } from './campaign-closure/campaign-closure.module';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TopModule } from './top/top.module';
import { ReportModule } from './report/report.module';
import { OnboardingEmailModule } from './onboarding-email/onboarding-email.module';
import { ConversionModule } from './conversion/conversion.module';
import { IstoolsComponent } from './istools.component';
import { IntegrationModule } from './integration/integration.module';
import { ReferralModule } from './referral/referral.module';
import { AffiliationMassRestrictionModule } from './affiliation-mass-restriction/affiliation-mass-restriction.module';
import { BiddingDetectionModule } from './brand-bidding-detection';
import { ProductFeedModule } from './product-feed/product-feed.module';
import { CampaignBudgetModule } from './campaign-budget';
import { FeaturedCampaignModule } from './featured-campaign';
import {PopupModule} from '../shared';
import {TranslateModule} from '@ngx-translate/core';
import {BaseBonusModule} from './bonus/base-bonus.module';
import {PartnerSiteModule} from './partner-site';
import {
    BankAccountHistoryModule
} from './report/bank-account-history';
import { AddClicksForCampaignModule } from './add-clicks-for-campaign/add-clicks-for-campaign.module';

@NgModule({
    imports: [
        TopModule,
        ReportModule,
        RouterModule,
        OnboardingEmailModule,
        IntegrationModule,
        ConversionModule,
        ReferralModule,
        AffiliationMassRestrictionModule,
        BiddingDetectionModule,
        ProductFeedModule,
        CampaignClosureModule,
        CampaignBudgetModule,
        FeaturedCampaignModule,
        PopupModule,
        TranslateModule,
        BaseBonusModule,
        PartnerSiteModule,
        BankAccountHistoryModule,
        AddClicksForCampaignModule
    ],
    providers: [],
    declarations: [IstoolsComponent],
    exports: [IstoolsComponent]
})

export class IstoolsModule { }
