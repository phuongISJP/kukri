import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    BaseModule,
    DirectivesModule,
    MultilineNumberValidatorModule,
    MultiSelectorModule,
    SingleAutocompleteModule
} from '../../../shared';
import { PaymentMassUpdateComponent } from './payment-mass-update.component';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        MultilineNumberValidatorModule,
        MultiSelectorModule,
        SingleAutocompleteModule,
        DirectivesModule],
    providers: [],
    declarations: [PaymentMassUpdateComponent]
} )

export class PaymentMassUpdateModule { }
