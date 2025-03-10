import { NgModule } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterModule } from '@angular/router';
import { MassApprovalModule } from './mass-approval/mass-approval.module';
import {
    RegisterWithClickIdModule
} from './register-with-click-id/register-with-click-id.module';
import {
    PaymentTaxMassUpdateModule
} from './payment-tax-mass-update/payment-tax-mass-update.module';
import { ConversionComponent } from './conversion.component';
import {
    PaymentMassUpdateModule
} from './payment-mass-update/payment-mass-update.module';
import {
    ApiService,
    AutoUpdateRankService,
    CampaignService,
    ConversionService,
    CountryService,
    LocalizationService,
    MassApprovalService,
    MomentService,
    MonthlyClosureService,
    PaymentMassUpdateService,
    StaffAccountService
} from '../../shared';
import {
    RegisterConversionCsvModule
} from './register-conversion-csv/register-conversion-csv.module';
import { UpdateTotalPriceModule } from './update-total-price/update-total-price.module';
import { AutoUpdateRankModule } from './auto-update-rank/auto-update-rank.module';

@NgModule( {
    providers: [ApiService,
        CampaignService,
        CountryService,
        MassApprovalService,
        LocalizationService,
        MomentService,
        MonthlyClosureService,
        StaffAccountService,
        ConversionService,
        PaymentMassUpdateService,
        AutoUpdateRankService],
    imports: [RouterModule,
        MassApprovalModule,
        RegisterWithClickIdModule,
        RegisterConversionCsvModule,
        PaymentMassUpdateModule,
        PaymentTaxMassUpdateModule,
        UpdateTotalPriceModule,
        MatProgressBarModule,
        AutoUpdateRankModule],
    declarations: [ConversionComponent],
    exports: [ConversionComponent]
} )

export class ConversionModule {
}
