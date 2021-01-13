import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';
import { BaseModule  } from '../../../../../shared/modules';

import { ListCustomCreativesComponent } from './list-custom-creatives.component';
import {MatTabsModule} from '@angular/material/tabs';

@NgModule( {
    imports: [
        BaseModule ,
        ClipModule,
        FormsModule,
        CustomFormsModule,
        MatTabsModule
    ],
    declarations: [ListCustomCreativesComponent],
    exports: [ListCustomCreativesComponent, MatTabsModule]
})

export class ListCustomCreativesModule { }