import { NgModule } from '@angular/core';

import { BaseModule } from '../shared/modules';
import { HomeModule } from './home/home.module';
import { ProductModule } from './product/product.module';
import { ProductSearchModule } from './product-search/product-search.module';
import { PageNotFoundModule } from './page-not-found/page-not-found.module';
import { BankAccountModule } from './bank-account/bank-account.module';
import { ReportsModule } from './reports/reports.module';
import { DashboardComponent } from './dashboard.component';
import { ToBeDoneComponent } from './to-be-done.component';
import { CreativeSearchModule } from './creative/creative-search/creative-search.module';
import { BrandModule } from './brand/brand.module';

@NgModule( {
    imports: [
        BaseModule,
        HomeModule,
        ProductModule,
        ProductSearchModule,
        PageNotFoundModule,
        ProductSearchModule,
        BankAccountModule,
        ReportsModule,
        CreativeSearchModule,
        BrandModule
    ],
    declarations: [DashboardComponent, ToBeDoneComponent],
    exports: [DashboardComponent, ToBeDoneComponent]
})

export class DashboardModule { }