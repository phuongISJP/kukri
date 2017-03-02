import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoaderModule } from '../../../../../shared/modules';

import { ListCustomCreativesComponent } from './list-custom-creatives.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule
    ],
    declarations: [ListCustomCreativesComponent],
    exports: [ListCustomCreativesComponent]
})

export class ListCustomCreativesModule { }