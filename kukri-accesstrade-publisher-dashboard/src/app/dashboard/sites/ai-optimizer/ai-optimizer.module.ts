import {
    DecisionTreeService
} from '../../../shared/services/common/decision-tree.service';
import { AiOptimizerComponent } from './ai-optimizer.component';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    BaseModule,
    DateRangePickerModule,
    MultiSelectorModule,
    PipesModule,
    SingleAutocompleteModule
} from '../../../shared/modules';
import {
    DecisionTreeModule
} from '../../../shared/components/decision-tree/decision-tree.module';
import { DirectivesModule } from '../../../shared/modules';
import {
    CustomDateRangePickerDirective,
    DateRangePickerDirective
} from "../../../shared/directives/daterangepicker";

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule,
        DateRangePickerModule,
        MultiSelectorModule,
        SingleAutocompleteModule,
        DecisionTreeModule,
        DirectivesModule,
        DateRangePickerDirective,
        CustomDateRangePickerDirective,
    ],
    providers: [ DecisionTreeService ],
    declarations: [AiOptimizerComponent],
    exports: [AiOptimizerComponent]
} )

export class AiOptimizerModule { }
