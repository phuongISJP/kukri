import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MassApprovalModule } from './mass-approval/mass-approval.module';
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
} from '../../shared/services';

@NgModule({
    providers: [ApiService,
        CampaignService,
        CountryService,
        MassApprovalService,
        LocalizationService,
        MomentService,
        MonthlyClosureService,
        StaffAccountService],
    imports: [RouterModule, MassApprovalModule],
    declarations: [ConversionComponent],
    exports: [ConversionComponent]
})

export class ConversionModule { }