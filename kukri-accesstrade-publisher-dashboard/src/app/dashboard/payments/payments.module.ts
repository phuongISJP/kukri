import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PaymentsComponent } from './payments.component';
import {
    BaseModule,
    DateRangePickerModule,
    PipesModule,
    SingleSelectorModule
} from '../../shared/modules';
import { PaymentsService } from '../../shared/services';
import { ThousandsSeparatorPipe } from '../../shared/pipes';
import { InvoiceDetailsModule } from 'src/app/dashboard/payments/invoice-details/invoice-details.module';
import { InvoiceDetailsComponent } from './invoice-details/invoice-details.component';
import { ProcessStageComponent } from './process-stage-details/process-stage-details.component';
import { ProcessStageDetailsModule } from './process-stage-details/process-stage-details.module';

@NgModule( {
    imports: [
        BaseModule ,
        FormsModule,
        PipesModule,
        DateRangePickerModule,
        SingleSelectorModule,
        InvoiceDetailsModule,
        ProcessStageDetailsModule
    ],
    declarations: [PaymentsComponent],
    entryComponents: [
        InvoiceDetailsComponent,
        ProcessStageComponent
    ],
    exports: [PaymentsComponent],
    providers: [PaymentsService, ThousandsSeparatorPipe]
})

export class PaymentsModule { }