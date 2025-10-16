import {NgNavigatorShareService} from 'ng-navigator-share';
import {
    BaseModule,
    DirectivesModule,
    PipesModule,
    SingleAutocompleteModule,
    SingleSelectorModule
} from '../../../../shared/modules';
import {NgModule} from '@angular/core';
import {VouchersComponent} from './vouchers.component';
import {FormsModule} from '@angular/forms';
import {InfiniteScrollModule} from 'ngx-infinite-scroll';
import {MatExpansionModule} from "@angular/material/expansion";
import {VoucherService} from '../../../../shared';

@NgModule({
  declarations: [VouchersComponent],
    imports: [
        BaseModule,
        FormsModule,
        SingleAutocompleteModule,
        SingleSelectorModule,
        MatExpansionModule,
        PipesModule,
        InfiniteScrollModule,
        DirectivesModule
    ],
  exports: [VouchersComponent],
  providers: [VoucherService, NgNavigatorShareService]
})
export class VouchersModule { }
