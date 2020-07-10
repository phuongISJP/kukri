import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { 
    BaseModule,
    MultilineNumberValidatorModule,
    MultiSelectorModule, 
    SingleAutocompleteModule,
    DateRangePickerModule
} from '../../../shared/modules';
import { PaymentMassUpdateComponent } from './payment-mass-update.component';
@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        MultilineNumberValidatorModule,
        MultiSelectorModule,
        SingleAutocompleteModule,
        DateRangePickerModule],
    providers: [],
    declarations: [PaymentMassUpdateComponent]
} )

export class PaymentMassUpdateModule { }