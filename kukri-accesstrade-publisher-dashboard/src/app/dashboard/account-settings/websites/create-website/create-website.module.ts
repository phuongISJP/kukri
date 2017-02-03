import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation'

import { CreateWebsiteComponent } from './create-website.component';
import { MultiSelectorComponent, SingleSelectorComponent } from '../../../../shared/components';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        CustomFormsModule
    ],
    declarations: [CreateWebsiteComponent, MultiSelectorComponent, SingleSelectorComponent],
    exports: [CreateWebsiteComponent]
})

export class CreateWebsiteModule { }