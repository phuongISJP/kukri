import { NgModule } from '@angular/core';
import { UpsizedRewardListComponent } from './upsized-reward-list.component';
import { CommonModule } from '@angular/common';
import { NgxLoadingModule } from 'ngx-loading';
import { TranslateModule } from '@ngx-translate/core';
import { PipesModule, QuickDateRangeSelectorModule } from '../../../../../shared/modules';
import { RouterModule } from '@angular/router';
import {
    UpsizedRewardSearchModule
} from './upsized-reward-search/upsized-reward-search.module';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';

@NgModule({
    declarations: [UpsizedRewardListComponent],
    imports: [
        CommonModule,
        NgxLoadingModule,
        TranslateModule,
        PipesModule,
        RouterModule,
        UpsizedRewardSearchModule,
        FormsModule,
        MatInputModule,
        QuickDateRangeSelectorModule,
    ],
    exports: [UpsizedRewardListComponent],
})
export class UpsizedRewardListModule { }
