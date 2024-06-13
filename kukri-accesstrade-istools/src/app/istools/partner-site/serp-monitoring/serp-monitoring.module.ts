import {NgModule} from '@angular/core';
import {SerpMonitoringComponent} from './serp-monitoring.component';
import {RouterModule} from '@angular/router';
import {AlertModule} from '../../../shared/modules/alert.module';
import {CommonModule} from '@angular/common';
import {LoaderModule, PopupModule, SerpMonitoringService} from '../../../shared';
import {MatTabsModule} from '@angular/material/tabs';
import {SerpTabContentComponent} from './serp-tab-content/serp-tab-content.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatRadioModule} from '@angular/material/radio';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {KeywordListComponent} from './keyword-list/keyword-list.component';
import {NgxSkeletonLoaderModule} from 'ngx-skeleton-loader';
import {NgSelectModule} from '@ng-select/ng-select';

@NgModule({
    imports: [
        RouterModule,
        AlertModule,
        CommonModule,
        LoaderModule,
        MatTabsModule,
        ReactiveFormsModule,
        MatRadioModule,
        MatSlideToggleModule,
        FormsModule,
        ReactiveFormsModule,
        PopupModule,
        NgxSkeletonLoaderModule,
        NgSelectModule,
    ],
    providers: [SerpMonitoringService],
    declarations: [SerpMonitoringComponent, SerpTabContentComponent, KeywordListComponent],
    exports: [SerpMonitoringComponent, SerpTabContentComponent, KeywordListComponent]
})

export class SerpMonitoringModule { }