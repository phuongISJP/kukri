import {NgModule} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {PaymentsComponent} from './payments.component';
import {
    BaseModule,
    DateRangePickerModule,
    PipesModule,
    SingleSelectorModule, YourLifetimeRewardModule
} from '../../shared/modules';
import {PaymentsService, ThousandsSeparatorPipe} from '../../shared';
import {InvoiceDetailsModule} from 'src/app/dashboard/payments/invoice-details/invoice-details.module';
import {InvoiceDetailsComponent} from './invoice-details/invoice-details.component';
import {ProcessStageComponent} from './process-stage-details/process-stage-details.component';
import {ProcessStageDetailsModule} from './process-stage-details/process-stage-details.module';
import {DirectivesModule} from '../../shared/modules/directives.module';
import {NgxLoadingModule} from "ngx-loading";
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
