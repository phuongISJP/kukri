import {NgModule} from '@angular/core';

import {BaseModule} from '../shared/modules';
import {HomeModule} from './home/home.module';
import {ProductModule} from './product/product.module';
import {PageNotFoundModule} from './page-not-found/page-not-found.module';
import {BankAccountModule} from './bank-account/bank-account.module';
import {ReportsModule} from './reports/reports.module';
import {DashboardComponent} from './dashboard.component';
import {ToBeDoneComponent} from './to-be-done.component';
import {CreativeSearchModule} from './creative/creative-search/creative-search.module';
import {SearchModule} from './search/search.module';
import {BrandModule} from './brand/brand.module';
import {AccountModule} from './account/account.module';
import {OnboardingQuestionModule} from './onboarding-question/onboarding-question.module';
import {MatDialogModule} from '@angular/material/dialog';
import {CampaignDetailsModule} from './campaign-details/campaign-details.module';
import {LinkModule} from './links/link.module';
import {NewReportsModule} from './new-reports/new-reports.module';

@NgModule({
    imports: [
        BaseModule,
        HomeModule,
        ProductModule,
        SearchModule,
        PageNotFoundModule,
        BankAccountModule,
        ReportsModule,
        CreativeSearchModule,
        BrandModule,
        AccountModule,
        OnboardingQuestionModule,
        MatDialogModule,
        CampaignDetailsModule,
        LinkModule,
        NewReportsModule
    ],
    declarations: [DashboardComponent, ToBeDoneComponent],
    exports: [DashboardComponent, ToBeDoneComponent]
})

export class DashboardModule {
}
