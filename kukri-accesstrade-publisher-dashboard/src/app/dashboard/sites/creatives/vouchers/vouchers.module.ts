import { NgNavigatorShareService } from 'ng-navigator-share';
import { DirectivesModule, PipesModule } from '../../../../shared/modules';
import { NgModule } from '@angular/core';
import { VouchersComponent } from './vouchers.component';
import { FormsModule } from '@angular/forms';
import {
    BaseModule,
    SingleAutocompleteModule,
    SingleSelectorModule
} from 'src/app/shared/modules';
import { VoucherService } from 'src/app/shared/services';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { MatExpansionModule } from "@angular/material/expansion";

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
