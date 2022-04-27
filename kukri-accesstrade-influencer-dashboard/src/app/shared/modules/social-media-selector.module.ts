import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SocialMediaSelectorComponent } from '../components';
import { TranslateModule } from "@ngx-translate/core";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule
    ],
    declarations: [ SocialMediaSelectorComponent ],
    exports: [ SocialMediaSelectorComponent ]
} )

export class SocialMediaSelectorModule { }