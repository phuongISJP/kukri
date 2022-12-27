import { NgModule } from '@angular/core';
import { PipesModule } from '../../shared/modules/pipes.module';
import { CampaignDetailsComponent } from './campaign-details.component';
import { BaseModule } from 'src/app/shared/modules';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule
    ],
    declarations: [CampaignDetailsComponent],
    exports: [CampaignDetailsComponent]
})

export class CampaignDetailsModule { }