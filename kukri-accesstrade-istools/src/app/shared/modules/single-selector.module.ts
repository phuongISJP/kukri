import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SingleSelectorComponent } from '../components';
import { TranslateModule } from "ng2-translate";

@NgModule( {
    imports: [
        CommonModule,
        CommonModule,
        TranslateModule.forRoot()
    ],
    declarations: [ SingleSelectorComponent ],
    exports: [ SingleSelectorComponent ]
} )

export class SingleSelectorModule { }