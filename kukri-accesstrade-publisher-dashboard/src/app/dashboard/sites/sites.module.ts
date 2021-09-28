import { NgModule } from '@angular/core';

import { SitesComponent } from './sites.component';
import { CampaignsModule } from './campaigns/campaigns.module';
import { ReportsModule } from './reports/reports.module';
import { BaseModule  } from '../../shared/modules';
import { AiOptimizerModule } from './ai-optimizer/ai-optimizer.module';
import { CreativesModule } from './creatives/creatives.module';

@NgModule({
    imports: [
        BaseModule ,
        CampaignsModule,
        ReportsModule,
        AiOptimizerModule,
        CreativesModule
    ],
    declarations: [SitesComponent],
    exports: [SitesComponent]
})

export class SitesModule { }