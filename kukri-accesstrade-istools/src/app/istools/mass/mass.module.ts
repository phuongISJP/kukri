import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MassComponent } from './mass.component';
import { AffiliationMassRestrictionModule } from './affiliation-mass-restriction/affiliation-mass-restriction.module';
import {
    ApiService,
    CountryService,
    AffiliationMassRestrictionService
} from '../../shared/services';

@NgModule({
    providers: [ApiService,
        CountryService,
        AffiliationMassRestrictionService],
    imports: [RouterModule, AffiliationMassRestrictionModule],
    declarations: [MassComponent],
    exports: [MassComponent]
})

export class MassModule { }