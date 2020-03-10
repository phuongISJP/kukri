import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { HeaderModule } from './header.module';
import { DirectivesModule } from './directives.module';
import { HttpClientModule } from '@angular/common/http';
import { PipesModule } from './pipes.module';

@NgModule( {
    exports: [
        CommonModule,
        RouterModule,
        HttpClientModule,
        TranslateModule,
        PipesModule,
        HeaderModule,
        DirectivesModule,
    ]
})

export class BaseModule { }
