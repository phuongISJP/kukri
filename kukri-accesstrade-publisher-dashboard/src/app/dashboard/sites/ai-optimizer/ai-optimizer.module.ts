import { AiOptimizerService } from 'src/app/shared/services';
import { AiOptimizerComponent } from './ai-optimizer.component';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule, PipesModule, DateRangePickerModule, MultiSelectorModule, SingleAutocompleteModule } from '../../../shared/modules';
import { DecisionTreeModule } from 'src/app/shared/components/decision-tree/decision-tree.module';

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
    providers: [ AiOptimizerService ],
    declarations: [AiOptimizerComponent],
    exports: [AiOptimizerComponent]
} )

export class AiOptimizerModule { }