import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PaymentsComponent } from './payments.component';
import {
    BaseModule,
    DateRangePickerModule,
    DirectivesModule,
    ItemTagsModule,
    PipesModule,
    SingleSelectorModule,
    YourLifetimeRewardModule
} from '../../shared/modules';
import { PaymentsService, ThousandsSeparatorPipe } from '../../shared';
import {
    InvoiceDetailsModule
} from 'src/app/dashboard/payments/invoice-details/invoice-details.module';
import { InvoiceDetailsComponent } from './invoice-details/invoice-details.component';
import {
    ProcessStageComponent
} from './process-stage-details/process-stage-details.component';
import {
    ProcessStageDetailsModule
} from './process-stage-details/process-stage-details.module';
import { NgxLoadingModule } from 'ngx-loading';
import { InvoiceSearchModule } from './invoice-search/invoice-search.module';
import { AtNoticeModule } from '../../shared/modules/at-notice.module';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule,
        DateRangePickerModule,
        SingleSelectorModule,
        InvoiceDetailsModule,
        ProcessStageDetailsModule,
        DirectivesModule,
        NgxLoadingModule,
        InvoiceSearchModule,
        ItemTagsModule,
        YourLifetimeRewardModule,
        AtNoticeModule,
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
