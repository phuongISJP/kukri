import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'
import { ClipModule } from 'ng2-clip';
import { LoaderModule } from '../../../../../shared/modules';

import { ShowSeoContentComponent } from './show-seo-content.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        CustomFormsModule,
        ClipModule,
        LoaderModule
    ],
    declarations: [ShowSeoContentComponent],
    exports: [ShowSeoContentComponent]
})

export class ShowSeoContentModule { }