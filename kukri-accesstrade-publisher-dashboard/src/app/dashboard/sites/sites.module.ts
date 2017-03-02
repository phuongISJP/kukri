import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { SitesComponent } from './sites.component';
import { CampaignsModule } from './campaigns/campaigns.module';
import { ReportsModule } from './reports/reports.module';
import { LoaderModule } from '../../shared/modules';


@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        CampaignsModule,
        ReportsModule,
        LoaderModule
    ],
    declarations: [SitesComponent],
    exports: [SitesComponent]
})

export class SitesModule { }