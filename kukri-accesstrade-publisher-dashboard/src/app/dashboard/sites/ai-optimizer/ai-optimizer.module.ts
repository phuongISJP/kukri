import { DecisionTreeService } from 'src/app/shared/services/common/decision-tree.service';
import { AiOptimizerComponent } from './ai-optimizer.component';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule, PipesModule, DateRangePickerModule, MultiSelectorModule, SingleAutocompleteModule } from '../../../shared/modules';
import { DecisionTreeModule } from 'src/app/shared/components/decision-tree/decision-tree.module';
import { DirectivesModule } from '../../../shared/modules/directives.module';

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
    ],
    providers: [ DecisionTreeService ],
    declarations: [AiOptimizerComponent],
    exports: [AiOptimizerComponent]
} )

export class AiOptimizerModule { }
