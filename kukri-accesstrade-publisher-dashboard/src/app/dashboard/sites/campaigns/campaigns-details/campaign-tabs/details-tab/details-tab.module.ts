import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule, PipesModule } from '../../../../../../shared/modules';
import { DetailsTabComponent } from './details-tab.component';
import { NgxLoadingModule } from 'ngx-loading';
import { DirectivesModule } from '../../../../../../shared/modules/directives.module';
import { UpsizedRewardModule } from './upsized-reward/upsized-reward.module';
import { CollapsibleGroupModule } from '../../../../../../shared/modules/collapsible-group.module';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        ClipModule,
        NgxLoadingModule,
        DirectivesModule,
        CollapsibleGroupModule,
        DirectivesModule,
        UpsizedRewardModule
    ],
    declarations: [DetailsTabComponent],
    exports: [DetailsTabComponent]
})

export class DetailsTabModule { }
