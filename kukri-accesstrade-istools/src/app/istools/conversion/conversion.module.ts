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
import { ConversionComponent } from './conversion.component';
import { MassApprovalModule } from './mass-approval/mass-approval.module';
import { PaymentMassUpdateModule } from './payment-mass-update/payment-mass-update.module';
import { RegisterWithClickIdModule } from './register-with-click-id/register-with-click-id.module';
import { UpdateTotalPriceComponent } from './update-total-price/update-total-price.component';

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
    imports: [RouterModule, MassApprovalModule, RegisterWithClickIdModule, PaymentMassUpdateModule, MatProgressBarModule],
    declarations: [ConversionComponent, UpdateTotalPriceComponent],
    exports: [ConversionComponent]
})

export class ConversionModule { }