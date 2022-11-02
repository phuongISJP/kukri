import { CampaignClosureModule } from './campaign-closure/campaign-closure.module';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TopModule } from './top/top.module';
import { ReportModule } from './report/report.module';
import { OnboardingEmailModule } from './onboarding-email/onboarding-email.module';
import { ConversionModule } from './conversion/conversion.module';
import { IstoolsComponent } from './istools.component';
import { IntegrationModule } from "./integration/integration.module";
import { ReferralModule } from "./referral/referral.module";
import { AffiliationMassRestrictionModule } from './affiliation-mass-restriction/affiliation-mass-restriction.module';
import { BiddingDetectionModule } from "./brand-bidding-detection/bidding-detection.module";
import { ProductFeedModule } from "./product-feed/product-feed.module";
import { CampaignBudgetModule } from "./campaign-budget/campaign-budget.module";
import { FeaturedCampaignModule } from "./featured-campaign/featured-campaign.module";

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
        FeaturedCampaignModule
    ],
    providers: [],
    declarations: [IstoolsComponent],
    exports: [IstoolsComponent]
})

export class IstoolsModule { }