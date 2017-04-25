import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClipModule } from 'ng2-clip';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';
import { LoaderModule } from '../../../../../shared/modules';

import { ListCustomCreativesComponent } from './list-custom-creatives.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        ClipModule,
        FormsModule,
        CustomFormsModule,
        LoaderModule
    ],
    declarations: [ListCustomCreativesComponent],
    exports: [ListCustomCreativesComponent]
})

export class ListCustomCreativesModule { }