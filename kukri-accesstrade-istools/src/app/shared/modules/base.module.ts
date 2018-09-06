import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HttpModule } from '@angular/http';
import { TranslateModule } from 'ng2-translate';
import { LoaderModule } from './loader.module';
import { PopupModule } from './popup.module';
import { PaginationModule } from './pagination.module';
import { AlertModule } from './alert.module';

@NgModule({
    exports: [
        RouterModule,
        HttpModule,
        TranslateModule,
        LoaderModule,
        PopupModule,
        PaginationModule,
        AlertModule
    ]
})

export class BaseModule { }