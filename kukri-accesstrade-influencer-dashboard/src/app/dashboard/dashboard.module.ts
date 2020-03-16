import { NgModule } from '@angular/core';
import { HomeModule } from './home/home.module'
import { ProductModule } from './product/product.module'

import { DashboardComponent } from './dashboard.component';
import { ToBeDoneComponent } from './to-be-done.component'
import {
    ApiService,
    AuthService,
    GuardService,
    JwtService,
    MomentService,
    NumberService,
    StringService
} from '../shared/services';
import { BaseModule } from '../shared/modules';
import { ProductComponent } from './product/product.component';
import { ProductSearchModule } from './product-search/product-search.module';
import { ReportsModule } from './reports/reports.module';
import { PageNotFoundModule } from './page-not-found/page-not-found.module';

@NgModule( {
    imports: [
        BaseModule,
        HomeModule,
        ProductModule,
        ProductSearchModule,
        ReportsModule,
        PageNotFoundModule
    ],
    providers: [GuardService, ApiService, MomentService, JwtService, AuthService, NumberService, StringService],
    declarations: [DashboardComponent, ToBeDoneComponent],
    exports: [DashboardComponent, ToBeDoneComponent]
})

export class DashboardModule { }