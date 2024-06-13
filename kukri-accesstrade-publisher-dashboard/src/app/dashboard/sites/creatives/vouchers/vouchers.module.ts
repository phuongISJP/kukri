import { NgNavigatorShareService } from 'ng-navigator-share';
import { ClipModule } from 'ng2-clip';
import { PipesModule } from './../../../../shared/modules/pipes.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VouchersComponent } from './vouchers.component';
import { FormsModule } from '@angular/forms';
import { BaseModule, LoaderModule, SingleAutocompleteModule, SingleSelectorModule } from 'src/app/shared/modules';
import { MatExpansionModule } from '@angular/material';
import { VoucherService } from 'src/app/shared/services';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import {DirectivesModule} from "../../../../shared/modules/directives.module";

@NgModule({
  declarations: [VouchersComponent],
    imports: [
        BaseModule,
        FormsModule,
        SingleAutocompleteModule,
        SingleSelectorModule,
        MatExpansionModule,
        PipesModule,
        ClipModule,
        InfiniteScrollModule,
        DirectivesModule
    ],
  exports: [VouchersComponent],
  providers: [VoucherService, NgNavigatorShareService]
})
export class VouchersModule { }
