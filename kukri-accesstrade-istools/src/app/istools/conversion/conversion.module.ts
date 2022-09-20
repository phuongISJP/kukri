import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MassApprovalModule } from './mass-approval/mass-approval.module';
import { RegisterWithClickIdModule } from './register-with-click-id/register-with-click-id.module';
import {PaymentTaxMassUpdateModule} from './payment-tax-mass-update/payment-tax-mass-update.module';
import { ConversionComponent } from './conversion.component';
import { PaymentMassUpdateModule } from './payment-mass-update/payment-mass-update.module';
import {
    ApiService,
    CampaignService,
    CountryService,
    MassApprovalService,
    LocalizationService,
    MomentService,
    MonthlyClosureService,
    StaffAccountService,
    ConversionService,
    PaymentMassUpdateService
} from '../../shared/services';
import { RegisterConversionCsvModule } from './register-conversion-csv/register-conversion-csv.module';

@NgModule({
    providers: [ApiService,
        CampaignService,
        CountryService,
        MassApprovalService,
        LocalizationService,
        MomentService,
        MonthlyClosureService,
        StaffAccountService,
        ConversionService,
        PaymentMassUpdateService],
    imports: [RouterModule, MassApprovalModule, RegisterWithClickIdModule, RegisterConversionCsvModule, PaymentMassUpdateModule, PaymentTaxMassUpdateModule],
    declarations: [ConversionComponent],
    exports: [ConversionComponent]
})

export class ConversionModule { }