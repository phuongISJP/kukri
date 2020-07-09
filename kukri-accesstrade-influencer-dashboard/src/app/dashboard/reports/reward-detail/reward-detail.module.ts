import { NgModule } from '@angular/core';
import { BaseModule } from 'src/app/shared/modules';
import { RewardDetailComponent } from './reward-detail.component';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { RouterModule } from '@angular/router';

@NgModule( {
    imports: [
        RouterModule,
        BaseModule,
        FormsModule,
        InfiniteScrollModule
    ],
    declarations: [RewardDetailComponent],
    exports:[RewardDetailComponent]
})

export class RewardDetailModule { }