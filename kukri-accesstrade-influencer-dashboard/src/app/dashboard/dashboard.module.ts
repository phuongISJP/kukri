import { NgModule } from '@angular/core';
import {HomeModule} from './home/home.module'

import { DashboardComponent } from './dashboard.component';
import {
    ApiService,
    AuthService,
    FileService,
    GuardService,
    JwtService,
    MomentService,
    NumberService,
    StringService
} from '../shared/services';
import { BaseModule } from '../shared/modules';

@NgModule({
    imports: [
        BaseModule,
        HomeModule,
    ],
    providers: [GuardService, ApiService, MomentService, JwtService, AuthService, NumberService, FileService, StringService],
    declarations: [DashboardComponent],
    exports: [DashboardComponent]
})

export class DashboardModule { }