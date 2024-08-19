import { NgModule } from '@angular/core';
import { BaseModule } from 'src/app/shared/modules';
import { NewRewardDetailComponent } from './new-reward-detail.component';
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
    declarations: [NewRewardDetailComponent],
    exports:[NewRewardDetailComponent]
})

export class NewRewardDetailModule { }