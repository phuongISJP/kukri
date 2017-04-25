import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'

import { SingleSelectorModule, MultiSelectorModule, LoaderModule } from '../../../../shared/modules';
import { UpdateSiteComponent } from './update-site.component';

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
    declarations: [UpdateSiteComponent],
    exports: [UpdateSiteComponent]
})

export class UpdateSiteModule { }