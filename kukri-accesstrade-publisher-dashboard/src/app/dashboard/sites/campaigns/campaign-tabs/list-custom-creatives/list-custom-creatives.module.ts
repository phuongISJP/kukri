import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';
import { BaseModule  } from '../../../../../shared/modules';

import { ListCustomCreativesComponent } from './list-custom-creatives.component';

@NgModule( {
    imports: [
        BaseModule ,
        ClipModule,
        FormsModule,
        CustomFormsModule,
    ],
    declarations: [ListCustomCreativesComponent],
    exports: [ListCustomCreativesComponent]
})

export class ListCustomCreativesModule { }