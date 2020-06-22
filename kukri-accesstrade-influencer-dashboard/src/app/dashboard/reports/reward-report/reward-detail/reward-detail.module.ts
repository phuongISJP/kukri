import { NgModule } from '@angular/core';
import { BaseModule } from 'src/app/shared/modules';
import { RewardDetailComponent } from './reward-detail.component';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        InfiniteScrollModule
    ],
    declarations: [RewardDetailComponent],
    exports:[RewardDetailComponent]
})

export class RewardDetailModule { }