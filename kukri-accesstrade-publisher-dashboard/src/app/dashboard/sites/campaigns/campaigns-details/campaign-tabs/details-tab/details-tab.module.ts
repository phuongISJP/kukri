import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule, PipesModule } from '../../../../../../shared/modules';
import { DetailsTabComponent } from './details-tab.component';
import { NgxLoadingModule } from 'ngx-loading';
import { DirectivesModule } from '../../../../../../shared/modules/directives.module';
import { UpsizedRewardComponent } from './upsized-reward/upsized-reward.component';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        ClipModule,
        NgxLoadingModule,
        DirectivesModule
    ],
    declarations: [DetailsTabComponent, UpsizedRewardComponent],
    exports: [DetailsTabComponent, UpsizedRewardComponent]
})

export class DetailsTabModule { }