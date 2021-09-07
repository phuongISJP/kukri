import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';
import { BaseModule, SingleAutocompleteModule  } from '../../../../../shared/modules';

import { ListCustomCreativesComponent } from './list-custom-creatives.component';
import { MatTabsModule } from '@angular/material/tabs';
import { PipesModule } from "../../../../../shared/modules/";

@NgModule( {
    imports: [
        BaseModule ,
        ClipModule,
        FormsModule,
        CustomFormsModule,
        MatTabsModule,
        PipesModule,
        SingleAutocompleteModule
    ],
    declarations: [ListCustomCreativesComponent],
    exports: [ListCustomCreativesComponent, MatTabsModule]
})

export class ListCustomCreativesModule { }