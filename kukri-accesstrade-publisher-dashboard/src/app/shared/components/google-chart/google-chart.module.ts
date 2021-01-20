import { LoaderModule } from '../../modules/loader.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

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
    providers: [ GoogleChartService ],
    exports: [ GoogleChartComponent ]
} )
export class GoogleChartModule {}