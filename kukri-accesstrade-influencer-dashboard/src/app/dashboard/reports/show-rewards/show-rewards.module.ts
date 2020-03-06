import { NgModule } from '@angular/core';
import { ShowRewardsComponent } from './show-rewards.component';
import { BaseModule, PipesModule } from '../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollModule } from 'ngx-infinite-scroll'

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        PipesModule,
        InfiniteScrollModule
    ],
    declarations: [ShowRewardsComponent],
    exports: [ShowRewardsComponent]
})

export class ShowRewardsModule { }