import { NgModule } from '@angular/core';
import { HomeModule } from './home/home.module'

import { DashboardComponent } from './dashboard.component';
import { ToBeDoneComponent } from './to-be-done.component'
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

@NgModule( {
    imports: [
        BaseModule,
        HomeModule,
    ],
    providers: [GuardService, ApiService, MomentService, JwtService, AuthService, NumberService, FileService, StringService],
    declarations: [DashboardComponent, ToBeDoneComponent],
    exports: [DashboardComponent, ToBeDoneComponent]
})

export class DashboardModule { }