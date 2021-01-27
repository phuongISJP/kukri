import { DecisionTreeModule } from '../../../shared/components/decision-tree/decision-tree.module';
import { AiOptimizerComponent } from './ai-optimizer.component';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule, PipesModule, DateRangePickerModule, MultiSelectorModule, SingleAutocompleteModule } from '../../../shared/modules';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule,
        DateRangePickerModule,
        MultiSelectorModule,
        SingleAutocompleteModule,
        DecisionTreeModule
    ],
    declarations: [AiOptimizerComponent],
    exports: [AiOptimizerComponent]
} )

export class AiOptimizerModule { }