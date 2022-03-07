import { NgModule } from '@angular/core';

import { SitesComponent } from './sites.component';
import { CampaignsModule } from './campaigns/campaigns.module';
import { ReportsModule } from './reports/reports.module';
import { BaseModule  } from '../../shared/modules';
import { AiOptimizerModule } from './ai-optimizer/ai-optimizer.module';
import { CreativesModule } from './creatives/creatives.module';
import { SmartLinkTagModule } from "./smart-link-tag/smart-link-tag.module";
import { MobileService } from 'src/app/shared';

@NgModule({
    imports: [
        BaseModule,
        CampaignsModule,
        ReportsModule,
        AiOptimizerModule,
        CreativesModule,
        SmartLinkTagModule
    ],
    providers:[MobileService],
    declarations: [SitesComponent],
    exports: [SitesComponent]
})

export class SitesModule { }