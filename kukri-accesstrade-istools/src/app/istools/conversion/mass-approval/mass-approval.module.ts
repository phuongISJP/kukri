import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    BaseModule,
    DirectivesModule,
    MaxLinesValidatorModule,
    MultilineNumberValidatorModule,
    MultiSelectorModule,
    PipesModule,
    SingleAutocompleteModule
} from '../../../shared';
import { MassApprovalComponent } from './mass-approval.component';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        MultilineNumberValidatorModule,
        MultiSelectorModule,
        SingleAutocompleteModule,
        MaxLinesValidatorModule,
        PipesModule,
        NgSelectModule,
        DirectivesModule
    ],
    providers: [],
    declarations: [MassApprovalComponent]
} )

export class MassApprovalModule { }
