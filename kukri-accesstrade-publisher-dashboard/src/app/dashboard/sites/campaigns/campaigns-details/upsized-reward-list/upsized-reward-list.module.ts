import { NgModule } from '@angular/core';
import { UpsizedRewardListComponent } from './upsized-reward-list.component';
import { CommonModule } from '@angular/common';
import { NgxLoadingModule } from 'ngx-loading';
import { TranslateModule } from '@ngx-translate/core';
import { AtPaginationModule, PipesModule, QuickDateRangeSelectorModule } from '../../../../../shared/modules';
import { RouterModule } from '@angular/router';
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
        FormsModule,
        MatInputModule,
        QuickDateRangeSelectorModule,
        AtPaginationModule,
    ],
    exports: [UpsizedRewardListComponent],
})
export class UpsizedRewardListModule { }
