import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PaymentsComponent } from './payments.component';
import { BaseModule , PipesModule, DateRangePickerModule, SingleSelectorModule } from '../../shared/modules';
import { PaymentsService, MomentService, DateRangePickerService } from '../../shared/services';
import { ThousandsSeparatorPipe } from '../../shared/pipes';
import { InvoiceDetailsModule } from 'src/app/dashboard/payments/invoice-details/invoice-details.module';
import { InvoiceDetailsComponent } from './invoice-details/invoice-details.component';
import { RewardPendingDetailsComponent } from './reward-pending-details/reward-pending-details.component';
import { RewardPendingDetailsModule } from './reward-pending-details/reward-pending-details.module';

@NgModule( {
    imports: [
        BaseModule ,
        FormsModule,
        PipesModule,
        DateRangePickerModule,
        SingleSelectorModule,
        InvoiceDetailsModule,
        RewardPendingDetailsModule
    ],
    declarations: [PaymentsComponent],
    entryComponents: [
        InvoiceDetailsComponent,
        RewardPendingDetailsComponent
    ],
    exports: [PaymentsComponent],
    providers: [PaymentsService, ThousandsSeparatorPipe]
})

export class PaymentsModule { }