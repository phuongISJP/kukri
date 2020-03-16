import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { HeaderModule } from './header.module';
import { DirectivesModule } from './directives.module';
import { HttpClientModule } from '@angular/common/http';
import { PipesModule } from './pipes.module';
import { SingleSelectorModule } from './single-selector.module';
import { PageTitleModule } from './page-title.module';

@NgModule( {
    exports: [
        CommonModule,
        RouterModule,
        HttpClientModule,
        TranslateModule,
        PipesModule,
        HeaderModule,
        DirectivesModule,
        SingleSelectorModule,
        PageTitleModule,
    ]
})

export class BaseModule { }
