import { LoaderModule } from '../../modules/loader.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CommonService } from '../../services/google-chart/common.service';
import { GoogleChartService } from '../../services/google-chart/google-chart.service';

import { GoogleChartComponent } from './google-chart.component';

@NgModule( {
    imports: [
        CommonModule,
        LoaderModule
    ],
    declarations: [
        GoogleChartComponent
    ],
    providers: [CommonService, GoogleChartService],
    exports: [GoogleChartComponent]
} )
export class GoogleChartModule {}