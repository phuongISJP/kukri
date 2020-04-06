import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MassApprovalModule } from './mass-approval/mass-approval.module';
import { RegisterWithClickIdModule } from './register-with-click-id/register-with-click-id.module';
import { ConversionComponent } from './conversion.component';
import {
    ApiService,
    CampaignService,
    CountryService,
    MassApprovalService,
    LocalizationService,
    MomentService,
    MonthlyClosureService,
    StaffAccountService,
    ConversionService
} from '../../shared/services';

@NgModule({
    providers: [ApiService,
        CampaignService,
        CountryService,
        MassApprovalService,
        LocalizationService,
        MomentService,
        MonthlyClosureService,
        StaffAccountService,
        ConversionService],
    imports: [RouterModule, MassApprovalModule, RegisterWithClickIdModule],
    declarations: [ConversionComponent],
    exports: [ConversionComponent]
})

export class ConversionModule { }