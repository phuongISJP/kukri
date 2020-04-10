import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { DirectivesModule } from './directives.module';
import { PipesModule } from './pipes.module';

@NgModule( {
    exports: [
        CommonModule,
        RouterModule,
        HttpModule,
        TranslateModule,
        DirectivesModule,
        PipesModule
    ]
})

export class BaseModule { }
