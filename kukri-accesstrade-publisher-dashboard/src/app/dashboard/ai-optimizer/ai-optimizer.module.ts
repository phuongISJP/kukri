import { GoogleChartModule } from './../../shared/components/angular-google-chart/google-chart.module';
import { AiOptimizerComponent } from './ai-optimizer.component';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule, PipesModule, DateRangePickerModule, MultiSelectorModule, SingleAutocompleteModule } from '../../shared/modules';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule,
        DateRangePickerModule,
        MultiSelectorModule,
        SingleAutocompleteModule,
        GoogleChartModule
    ],
    declarations: [AiOptimizerComponent],
    exports: [AiOptimizerComponent]
} )

export class AiOptimizerModule { }