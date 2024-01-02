import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    BaseModule,
    DateRangePickerModule,
    MaxLinesValidatorModule,
    MultilineNumberValidatorModule,
    MultiSelectorModule, PipesModule,
    SingleAutocompleteModule
} from '../../../shared/modules';
import { MassApprovalComponent } from './mass-approval.component';
@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        MultilineNumberValidatorModule,
        MultiSelectorModule,
        SingleAutocompleteModule,
        DateRangePickerModule,
        MaxLinesValidatorModule,
        PipesModule
    ],
    providers: [],
    declarations: [MassApprovalComponent]
} )

export class MassApprovalModule { }