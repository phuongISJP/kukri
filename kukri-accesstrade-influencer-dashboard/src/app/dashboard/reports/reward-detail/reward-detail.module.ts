import { NgModule } from '@angular/core';
import { BaseModule } from 'src/app/shared/modules';
import { RewardDetailComponent } from './reward-detail.component';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { RouterModule } from '@angular/router';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

@NgModule( {
    imports: [
        RouterModule,
        BaseModule,
        FormsModule,
        InfiniteScrollModule,
        BrowserAnimationsModule
    ],
    declarations: [RewardDetailComponent],
    exports:[RewardDetailComponent]
})

export class RewardDetailModule { }