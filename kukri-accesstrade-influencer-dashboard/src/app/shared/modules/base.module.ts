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
import { SortDropDownModule } from './sort-drop-down.module';
import { FooterModule } from './footer.module';
import { SocialMediaSelectorModule } from './social-media-selector.module';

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
        SortDropDownModule,
        FooterModule,
        SocialMediaSelectorModule
    ]
})

export class BaseModule { }
