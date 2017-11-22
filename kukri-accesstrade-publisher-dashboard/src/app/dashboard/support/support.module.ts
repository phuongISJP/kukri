import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SupportComponent } from './support.component';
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
    declarations: [SupportComponent],
    exports: [SupportComponent],
    providers: [PaymentsService, ThousandsSeparatorPipe]
})

export class SupportModule { }