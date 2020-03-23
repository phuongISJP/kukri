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
    StringService,
    CountryService
} from '../shared/services';
import { BaseModule } from '../shared/modules';
import { ProductComponent } from './product/product.component';
import { ProductSearchModule } from './product-search/product-search.module';
import { PageNotFoundModule } from './page-not-found/page-not-found.module';
import { BankAccountModule } from './bank-account/bank-account.module';
import { ReportsModule } from './reports/reports.module';

@NgModule( {
    imports: [
        BaseModule,
        HomeModule,
        ProductModule,
        ProductSearchModule,
        PageNotFoundModule,
        ProductSearchModule,
        BankAccountModule,
        ReportsModule
    ],
    providers: [GuardService, ApiService, MomentService, JwtService, AuthService, NumberService, StringService],
    declarations: [DashboardComponent, ToBeDoneComponent],
    exports: [DashboardComponent, ToBeDoneComponent]
})

export class DashboardModule { }