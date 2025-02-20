import { NgModule } from '@angular/core';
import { BankAccountHistoryComponent } from './bank-account-history.component';
import { TranslateModule } from '@ngx-translate/core';
import {
    AtPaginationModule,
    DirectivesModule,
    LoaderModule,
    PaginationGroupModule,
    PipesModule
} from '../../../shared';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BankAccountService } from '../../../shared/services/bank-account';
import {
    BankAccountHistoryDetailsModalComponent
} from './bank-account-history-details-modal/bank-account-history-details-modal.component';
import { MatDialogModule } from '@angular/material/dialog';
import { NgxLoadingModule } from 'ngx-loading';

@NgModule( {
    declarations: [BankAccountHistoryComponent, BankAccountHistoryDetailsModalComponent],
    imports: [
        TranslateModule,
        LoaderModule,
        CommonModule,
        FormsModule,
        DirectivesModule,
        PaginationGroupModule,
        MatDialogModule,
        NgxLoadingModule,
        PipesModule,
        AtPaginationModule,
    ],
    exports: [BankAccountHistoryComponent],
    providers: [BankAccountService]
})
export class BankAccountHistoryModule {
}
