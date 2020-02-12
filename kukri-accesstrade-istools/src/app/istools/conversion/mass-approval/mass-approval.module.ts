import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SingleAutocompleteModule, BaseModule, MultilineNumberValidatorModule } from '../../../shared/modules';
import { MassApprovalComponent } from './mass-approval.component';
@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        SingleAutocompleteModule,
        MultilineNumberValidatorModule],
    providers: [],
    declarations: [MassApprovalComponent]
})

export class MassApprovalModule { }