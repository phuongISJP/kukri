import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { HeaderModule } from './header.module';

@NgModule( {
    exports: [
        CommonModule,
        RouterModule,
        HttpModule,
        TranslateModule,
        HeaderModule,
    ]
})

export class BaseModule { }