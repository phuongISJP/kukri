import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SingleSelectorComponent } from '../components';
import { TranslateModule } from "@ngx-translate/core";

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule
    ],
    declarations: [ SingleSelectorComponent ],
    exports: [ SingleSelectorComponent ]
} )

export class SingleSelectorModule { }