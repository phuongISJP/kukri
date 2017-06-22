import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PaymentsComponent } from './payments.component';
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
    declarations: [PaymentsComponent],
    exports: [PaymentsComponent],
    providers: [PaymentsService, ThousandsSeparatorPipe]
})

export class PaymentsModule { }