import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { LoaderModule } from './loader.module';
import { PopupModule } from './popup.module';
import { PaginationModule } from './pagination.module';
import { AlertModule } from './alert.module';
import { SingleSelectorModule } from './single-selector.module';

@NgModule({
    exports: [
        CommonModule,
        RouterModule,
        TranslateModule,
        LoaderModule,
        PopupModule,
        PaginationModule,
        AlertModule,
        SingleSelectorModule,
    ]
})

export class BaseModule { }
