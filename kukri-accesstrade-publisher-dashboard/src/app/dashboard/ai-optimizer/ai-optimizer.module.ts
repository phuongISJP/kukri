import { AiOptimizerComponent } from './ai-optimizer.component';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule , PipesModule, DateRangePickerModule } from '../../shared/modules';
import { PaymentsService, MomentService, DateRangePickerService } from '../../shared/services';
import { ThousandsSeparatorPipe } from '../../shared/pipes';

@NgModule( {
    imports: [
        BaseModule ,
        FormsModule,
        PipesModule,
        DateRangePickerModule,
    ],
    declarations: [AiOptimizerComponent],
    exports: [AiOptimizerComponent]
})

export class AiOptimizerModule { }