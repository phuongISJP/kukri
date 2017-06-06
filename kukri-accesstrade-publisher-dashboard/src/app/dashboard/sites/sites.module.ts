import { NgModule } from '@angular/core';

import { SitesComponent } from './sites.component';
import { CampaignsModule } from './campaigns/campaigns.module';
import { ReportsModule } from './reports/reports.module';
import { BaseModule  } from '../../shared/modules';


@NgModule({
    imports: [
        BaseModule ,
        CampaignsModule,
        ReportsModule,
    ],
    declarations: [SitesComponent],
    exports: [SitesComponent]
})

export class SitesModule { }