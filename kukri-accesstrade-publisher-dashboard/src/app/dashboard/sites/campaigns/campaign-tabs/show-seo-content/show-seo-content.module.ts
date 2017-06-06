import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'
import { ClipModule } from 'ng2-clip';
import { BaseModule  } from '../../../../../shared/modules';

import { ShowSeoContentComponent } from './show-seo-content.component';

@NgModule( {
    imports: [
        BaseModule ,
        FormsModule,
        CustomFormsModule,
        ClipModule,
    ],
    declarations: [ShowSeoContentComponent],
    exports: [ShowSeoContentComponent]
})

export class ShowSeoContentModule { }