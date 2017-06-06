import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpModule } from '@angular/http';
import { TranslateModule } from 'ng2-translate';
import { LoaderModule } from './loader.module';

@NgModule({
    exports: [
        CommonModule,
        RouterModule,
        HttpModule,
        TranslateModule,
        LoaderModule
    ]
})

export class BaseModule { }