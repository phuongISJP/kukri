import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'

import { SingleSelectorModule, MultiSelectorModule } from '../../../../shared/modules';
import { CreateWebsiteComponent } from './create-website.component';
// import { SingleSelectorComponent, MultiSelectorComponent } from '../../../../shared/components';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        CustomFormsModule,
        SingleSelectorModule, 
        MultiSelectorModule
    ],
    declarations: [CreateWebsiteComponent],
    exports: [CreateWebsiteComponent]
})

export class CreateWebsiteModule { }