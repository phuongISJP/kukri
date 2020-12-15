import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { 
    BaseModule,
    MultilineNumberValidatorModule,
    MultiSelectorModule, 
    SingleAutocompleteModule
} from '../../../shared/modules';
import { AffiliationMassRestrictionComponent } from './affiliation-mass-restriction.component';
@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        MultilineNumberValidatorModule,
        MultiSelectorModule,
        SingleAutocompleteModule],
    providers: [],
    declarations: [AffiliationMassRestrictionComponent]
} )

export class AffiliationMassRestrictionModule { }