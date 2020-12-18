import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { 
    BaseModule,
    MultilineNumberValidatorModule,
    MultiSelectorModule, 
    SingleAutocompleteModule
} from '../../shared/modules';
import {
    CountryService,
    AffiliationMassRestrictionService
} from '../../shared/services';
import { AffiliationMassRestrictionComponent } from './affiliation-mass-restriction.component';
@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        MultilineNumberValidatorModule,
        MultiSelectorModule,
        SingleAutocompleteModule],
    providers: [CountryService, AffiliationMassRestrictionService],
    declarations: [AffiliationMassRestrictionComponent],
    exports: [AffiliationMassRestrictionComponent]
} )
export class AffiliationMassRestrictionModule { }