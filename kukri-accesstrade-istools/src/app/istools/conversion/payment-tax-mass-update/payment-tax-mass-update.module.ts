import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule, MultilineNumberValidatorModule, MultiSelectorModule, SingleAutocompleteModule } from '../../../shared';
import { PaymentTaxMassUpdateComponent } from './payment-tax-mass-update.component';
@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        MultilineNumberValidatorModule,
        MultiSelectorModule,
        SingleAutocompleteModule],
    providers: [],
    declarations: [PaymentTaxMassUpdateComponent]
} )

export class PaymentTaxMassUpdateModule { }
