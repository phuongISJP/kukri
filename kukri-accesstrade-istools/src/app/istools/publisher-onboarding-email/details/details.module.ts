import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BaseModule, PipesModule } from "../../../shared/modules/";

import { DetailsComponent } from './details.component';

@NgModule( {
    imports: [
        FormsModule,
        BaseModule,
        CommonModule,
        RouterModule,
        PipesModule
    ],
    declarations: [DetailsComponent],
    exports: [DetailsComponent]
})

export class DetailsModule { }