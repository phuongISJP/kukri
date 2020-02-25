import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule, MultilineNumberValidatorModule, SingleAutocompleteModule } from '../../../shared/modules';
import { MassApprovalComponent } from './mass-approval.component';
@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        MultilineNumberValidatorModule,
        SingleAutocompleteModule],
    providers: [],
    declarations: [MassApprovalComponent]
} )

export class MassApprovalModule { }