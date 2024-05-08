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
import { NgSelectModule } from "@ng-select/ng-select";
@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        MultilineNumberValidatorModule,
        MultiSelectorModule,
        SingleAutocompleteModule,
        DateRangePickerModule,
        MaxLinesValidatorModule,
        PipesModule,
        NgSelectModule
    ],
    providers: [],
    declarations: [MassApprovalComponent]
} )

export class MassApprovalModule { }