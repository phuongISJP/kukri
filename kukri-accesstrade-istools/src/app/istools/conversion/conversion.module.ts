import { NgModule } from '@angular/core';
import { MatProgressBarModule } from '@angular/material';
import { RouterModule } from '@angular/router';
import {
    ApiService,
    CampaignService,
    ConversionService,
    CountryService,
    LocalizationService,
    MassApprovalService,
    MomentService,
    MonthlyClosureService,
    PaymentMassUpdateService,
    StaffAccountService
} from '../../shared/services';
import { RegisterConversionCsvModule } from './register-conversion-csv/register-conversion-csv.module';
import { ConversionComponent } from './conversion.component';
import { MassApprovalModule } from './mass-approval/mass-approval.module';
import { PaymentMassUpdateModule } from './payment-mass-update/payment-mass-update.module';
import { RegisterWithClickIdModule } from './register-with-click-id/register-with-click-id.module';
import { UpdateTotalPriceModule } from './update-total-price/update-total-price.module';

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
    imports: [RouterModule, MassApprovalModule, RegisterWithClickIdModule, RegisterConversionCsvModule, PaymentMassUpdateModule, UpdateTotalPriceModule,  MatProgressBarModule],
    declarations: [ConversionComponent],
    exports: [ConversionComponent]
})

export class ConversionModule { }