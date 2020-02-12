import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MassApprovalModule } from './mass-approval/mass-approval.module';
import { ConversionComponent} from './conversion.component';
import {
	ApiService,
	CampaignService,
	CountryService,
	MomentService,
	MonthlyClosureService,
	StaffAccountService,
	LocalizationService,
	ConversionService
} from '../../shared/services';

@NgModule({
	providers: [MomentService, CampaignService, ApiService, CountryService, MonthlyClosureService, StaffAccountService, LocalizationService, ConversionService],
	imports: [RouterModule, MassApprovalModule],
	declarations: [ConversionComponent],
	exports: [ConversionComponent]
})

export class ConversionModule { }