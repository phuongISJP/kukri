import { NgModule } from '@angular/core';
import { UpsizedRewardComponent } from './upsized-reward.component';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { PipesModule } from '../../../../../../../shared/modules';

@NgModule( {
    imports: [
        TranslateModule,
        CommonModule,
        PipesModule

    ],
    declarations: [UpsizedRewardComponent],
    exports: [UpsizedRewardComponent]
})

export class UpsizedRewardModule { }