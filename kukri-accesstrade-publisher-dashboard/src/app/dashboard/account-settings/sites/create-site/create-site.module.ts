import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'

import { SingleSelectorModule, MultiSelectorModule, LoaderModule } from '../../../../shared/modules';
import { CreateSiteComponent } from './create-site.component';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        CustomFormsModule,
        SingleSelectorModule, 
        MultiSelectorModule,
        LoaderModule
    ],
    declarations: [CreateSiteComponent],
    exports: [CreateSiteComponent]
})

export class CreateSiteModule { }