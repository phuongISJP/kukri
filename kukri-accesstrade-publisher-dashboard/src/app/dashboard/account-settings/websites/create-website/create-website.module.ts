import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { CreateWebsiteComponent } from './create-website.component';
import { MultiSelectorComponent, SingleSelectorComponent } from '../../../../shared/components';

@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],
    declarations: [CreateWebsiteComponent, MultiSelectorComponent, SingleSelectorComponent],
    exports: [CreateWebsiteComponent]
})

export class CreateWebsiteModule { }